"use server"

import { redirect } from "next/navigation"
import { getEventById } from "@/lib/site-content"

function requiredText(formData: FormData, key: string, max = 2000) {
    const value = formData.get(key)
    if (typeof value !== "string" || !value.trim() || value.length > max) {
        throw new Error(`Please provide a valid ${key}.`)
    }
    return value.trim()
}

function optionalText(formData: FormData, key: string, max = 500) {
    const value = formData.get(key)
    if (typeof value !== "string" || !value.trim()) return undefined
    if (value.length > max) throw new Error(`${key} is too long.`)
    return value.trim()
}

function email(formData: FormData) {
    const value = requiredText(formData, "email", 254)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) throw new Error("Please provide a valid email address.")
    return value
}

export async function submitEnquiry(formData: FormData) {
    const type = requiredText(formData, "type", 40)
    if (!["General enquiry", "Corporate training", "Speaker enquiry"].includes(type)) throw new Error("Invalid enquiry type.")

    const enquiry = {
        type,
        organisation: optionalText(formData, "organisation"),
        contactName: requiredText(formData, "contactName", 120),
        email: email(formData),
        telephone: optionalText(formData, "telephone", 40),
        industry: optionalText(formData, "industry", 120),
        requirements: requiredText(formData, "requirements", 4000),
    }
    // TODO: send by email or save to a database. For now it only logs.
    console.log("New enquiry:", enquiry)
    redirect("/thank-you")
}

export async function submitBooking(formData: FormData) {
    const eventId = requiredText(formData, "eventId", 100)
    const ticketCategory = requiredText(formData, "ticketCategory", 100)
    const quantity = Number(requiredText(formData, "quantity", 2))
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new Error("Choose between 1 and 20 tickets.")

    const event = await getEventById(eventId)
    if (!event) throw new Error("Event not found.")
    const ticket = event.tickets.find((option) => option.name === ticketCategory)
    if (!ticket || ticket.availableSeats < quantity) throw new Error("This ticket option is not available in the requested quantity.")

    const paymentMethod = requiredText(formData, "paymentMethod", 30)
    if (!["PayFast", "Yoco", "Ozow", "EFT"].includes(paymentMethod)) throw new Error("Invalid payment method.")

    const booking = {
        event: event.title,
        ticketCategory,
        quantity,
        contactName: requiredText(formData, "contactName", 120),
        email: email(formData),
        paymentMethod,
        total: ticket.price * quantity,
    }
    // TODO: save booking and take payment. For now it only logs.
    console.log("New booking:", booking)
    const reference = `EE-${Date.now().toString(36).toUpperCase()}`
    redirect(`/booking/confirmation?reference=${encodeURIComponent(reference)}`)
}