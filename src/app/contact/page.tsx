import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"
import { submitEnquiry } from "../actions"
import Link from "next/link"

const details = [
  ["mail", "Email", "info@elevatedge.co.za"],
  ["phone", "Telephone", "066 204 7907"],
  ["whatsapp", "WhatsApp", "082 324 6306"],
  ["location", "Location", "1108 Loerie Street, Birdwood Estate, Ifafi (Hartbeespoort)"],
] as const

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact us"
        title="Let’s talk about what your people need next."
        copy="Speak to us about training, events, corporate bookings, facilitators or a tailored workplace development solution."
      />
      <section className="bg-[#f5f7f6] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#071d2e]">We’re ready to help.</h2>
            <div className="mt-8 space-y-4">
              {details.map(([icon, label, value]) => (
                <div className="flex gap-4 rounded-2xl bg-white p-5" key={label}>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#edf5f4] text-[#07979a]">
                    <Icon className="size-5" name={icon} />
                  </span>
                  <span>
                    <small className="block text-xs font-bold uppercase tracking-wider text-[#60717c]">{label}</small>
                    <strong className="mt-1 block text-sm text-[#071d2e]">{value}</strong>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl bg-white">
              <iframe
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=1108+Loerie+Street+Boem+Crescent+Birdwood+Estate+Ifafi+Hartbeespoort+North+West+South+Africa&output=embed"
                title="Elevate Edge location"
              />
            </div>
          </div>
          <form action={submitEnquiry} className="panel grid gap-5 p-7 sm:grid-cols-2 sm:p-10">
            <input name="type" type="hidden" value="General enquiry" />
            <label className="text-xs font-bold text-[#071d2e]">
              Your name
              <input className="field mt-2" name="contactName" required />
            </label>
            <label className="text-xs font-bold text-[#071d2e]">
              Work email
              <input className="field mt-2" name="email" required type="email" />
            </label>
            <label className="text-xs font-bold text-[#071d2e]">
              Telephone
              <input className="field mt-2" name="telephone" />
            </label>
            <label className="text-xs font-bold text-[#071d2e]">
              Organisation
              <input className="field mt-2" name="organisation" />
            </label>
            <label className="text-xs font-bold text-[#071d2e] sm:col-span-2">
              How can we help?
              <textarea className="field mt-2 min-h-40 resize-y" name="requirements" required />
            </label>
            <button className="btn-primary sm:col-span-2 sm:justify-self-start" type="submit">
              Send enquiry <Icon className="size-4" name="arrow" />
            </button>
            <p className="text-xs leading-6 text-[#60717c] sm:col-span-2">
              By submitting this form you agree that Elevate Edge may use your details to respond to your enquiry, as
              explained in our{" "}
              <Link className="font-bold text-[#07979a]" href="/privacy">
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}
