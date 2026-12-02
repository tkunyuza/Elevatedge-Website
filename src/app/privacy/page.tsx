import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/SiteShell"

export const metadata: Metadata = {
  title: "Privacy Policy | Elevate Edge",
  description: "How Elevate Edge collects, uses and protects your personal information.",
}

const sections: [string, string[]][] = [
  [
    "Who we are",
    [
      "Elevate Edge (\"we\", \"us\") is a South African workplace training business. Our address is 1108 Loerie Street, Birdwood Estate, Ifafi (Hartbeespoort). You can contact us at info@elevatedge.co.za.",
      "Our Information Officer is Adv. LB Ramuedzisi, the owner of Elevate Edge. This policy explains how we handle personal information in line with the Protection of Personal Information Act, 2013 (POPIA).",
    ],
  ],
  [
    "What information we collect",
    [
      "We only collect the information you choose to send us through our website forms or by contacting us. Depending on the form, this can include your name, email address, telephone number, organisation, industry, number of employees, preferred training topics, preferred date, location, and the details of your training requirements or message.",
      "For event bookings, we may also ask for ticket choices, a payment method preference and a billing address. We do not currently take payments through this website.",
    ],
  ],
  [
    "Why we use it",
    [
      "We use your information to respond to your enquiry, prepare proposals and quotations, arrange training or events, send booking confirmations, and keep records of our business dealings with you.",
      "We do not sell your information, and we do not use it to send marketing to you unless you have agreed to receive it.",
    ],
  ],
  [
    "Who we share it with",
    [
      "We use trusted service providers to run the website and handle your enquiries: Resend, which delivers the enquiry email to us; Vercel, which hosts the website; and Microsoft Outlook, where we receive and store our email. These providers process information on our behalf and only so that we can provide our service.",
      "Our site also links to WhatsApp, and our Contact page may show a map from a third-party provider. If you use these, that provider handles your information under its own privacy policy.",
      "We may also disclose information where the law requires it.",
    ],
  ],
  [
    "Information stored outside South Africa",
    [
      "Some of our service providers store or process information on servers outside South Africa. When this happens, we take reasonable steps to make sure your information is protected to a similar standard.",
    ],
  ],
  [
    "How long we keep it",
    [
      "We keep your information only for as long as we need it to deal with your enquiry, deliver our services, and meet our legal and record-keeping obligations. After that, we delete it or make it anonymous.",
    ],
  ],
  [
    "How we protect it",
    [
      "We take reasonable technical and organisational steps to protect your information, including secure connections on our website and restricted access to the mailbox that receives enquiries. No method of sending information over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  ],
  [
    "Cookies and website data",
    [
      "We do not use advertising or tracking cookies. Our hosting provider may keep standard technical logs, such as your IP address and browser type, to keep the site running securely. If we add analytics in future, we will update this policy.",
    ],
  ],
  [
    "Your rights",
    [
      "Under POPIA you may ask us to confirm whether we hold information about you, to see it, to correct it, or to delete it. You may also object to us processing your information, or withdraw consent you gave us. To do any of these, email info@elevatedge.co.za and we will respond within a reasonable time.",
      "If you are not satisfied with how we handle your information, you have the right to complain to the Information Regulator of South Africa at inforegulator.org.za.",
    ],
  ],
  [
    "Changes to this policy",
    [
      "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
    ],
  ],
]

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        copy="How Elevate Edge collects, uses and protects your personal information."
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="text-sm text-[#60717c]">Last updated: 2 December 2026</p>
          {sections.map(([heading, paragraphs]) => (
            <div className="mt-10" key={heading}>
              <h2 className="text-xl font-extrabold text-[#071d2e]">{heading}</h2>
              {paragraphs.map((text) => (
                <p className="mt-3 leading-8 text-[#60717c]" key={text}>
                  {text}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-12 text-sm leading-7 text-[#60717c]">
            Questions about this policy? <Link className="font-bold text-[#07979a]" href="/contact">Contact us</Link>.
          </p>
        </div>
      </section>
    </main>
  )
}
