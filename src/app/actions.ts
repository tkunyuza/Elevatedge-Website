"use server"

import { redirect } from "next/navigation"
import { Resend } from "resend"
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

async function sendNotification(subject: string, replyTo: string, fields: Record<string, string | number | undefined>) {
    const body = Object.entries(fields)
        .filter(([, value]) => value !== undefined && value !== "")
        .map(([label, value]) => `${label}: ${value}`)
        .join("\n")

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.ENQUIRY_TO_EMAIL
    if (!apiKey || !to) {
        console.warn("RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing. Email not sent.\n" + body)
        return
    }

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
        from: "Elevate Edge <enquiries@elevatedge.co.za>",
        to,
        replyTo,
        subject,
        text: body,
    })
    if (error) {
        console.error("Email failed:", error)
        throw new Error("We could not send your message. Please try again or contact us directly.")
    }
}

async function sendAutoReply(to: string, name: string) {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) return

    const body = [
        `Hi ${name},`,
        "",
        "Thank you for contacting Elevate Edge. We have received your message and will respond as soon as we can.",
        "",
        "If your matter is urgent, you are welcome to call us on 066 204 7907 or message us on WhatsApp on 082 324 6306.",
        "",
        "Kind regards",
        "Elevate Edge",
        "info@elevatedge.co.za",
        "",
        "This is an automatic confirmation. Please reply to this email if you would like to add anything.",
    ].join("\n")

    try {
        const resend = new Resend(apiKey)
        const { error } = await resend.emails.send({
            from: "Elevate Edge <enquiries@elevatedge.co.za>",
            to,
            replyTo: "info@elevatedge.co.za",
            subject: "We have received your enquiry | Elevate Edge",
            text: body,
        })
        if (error) console.error("Auto-reply failed:", error)
    } catch (error) {
        console.error("Auto-reply failed:", error)
    }
}

export async function submitEnquiry(formData: FormData) {
    const type = requiredText(formData, "type", 40)
    if (!["General enquiry", "Corporate training", "Speaker enquiry"].includes(type)) throw new Error("Invalid enquiry type.")

    const contactName = requiredText(formData, "contactName", 120)
    const senderEmail = email(formData)

    await sendNotification(`New ${type.toLowerCase()} from ${contactName}`, senderEmail, {
        Type: type,
        Name: contactName,
        Email: senderEmail,
        Telephone: optionalText(formData, "telephone", 40),
        Organisation: optionalText(formData, "organisation"),
        Industry: optionalText(formData, "industry", 120),
        "Number of employees": optionalText(formData, "employeeCount", 6),
        "Preferred topics": optionalText(formData, "preferredTopics", 500),
        "Preferred date": optionalText(formData, "preferredDate", 40),
        Location: optionalText(formData, "location", 200),
        Requirements: requiredText(formData, "requirements", 4000),
    })
    await sendAutoReply(senderEmail, contactName)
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

    const contactName = requiredText(formData, "contactName", 120)
    const senderEmail = email(formData)
    const reference = `EE-${Date.now().toString(36).toUpperCase()}`

    await sendNotification(`New booking ${reference}: ${event.title}`, senderEmail, {
        Reference: reference,
        Event: event.title,
        Ticket: ticketCategory,
        Quantity: quantity,
        "Total (excl. VAT)": `R ${(ticket.price * quantity).toLocaleString("en-ZA")}`,
        "Payment method": paymentMethod,
        Name: contactName,
        Email: senderEmail,
        Telephone: optionalText(formData, "telephone", 40),
        Organisation: optionalText(formData, "organisation", 150),
        "Billing address": optionalText(formData, "billingAddress", 500),
    })
    redirect(`/booking/confirmation?reference=${encodeURIComponent(reference)}`)
}
