import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/SiteShell"

export const metadata: Metadata = {
  title: "Terms and Conditions | Elevate Edge",
  description: "The terms that apply to using the Elevate Edge website and booking our training and events.",
}

const sections: [string, string[]][] = [
  [
    "About these terms",
    [
      "These terms apply to your use of the Elevate Edge website and to training programmes, events and other services we offer. By using the site or booking with us, you agree to them. Elevate Edge is based at 1108 Loerie Street, Birdwood Estate, Ifafi (Hartbeespoort), and you can reach us at info@elevatedge.co.za.",
    ],
  ],
  [
    "Our services",
    [
      "We provide workplace training, seminars and professional events. The programmes and events on this website are descriptions of what we offer. Dates, venues, content and prices may change, and we confirm final details in writing in a proposal, quotation or booking confirmation.",
    ],
  ],
  [
    "Enquiries and proposals",
    [
      "Sending an enquiry through the website does not create a contract. A contract is formed only when we have confirmed the details with you in writing and you have accepted them.",
    ],
  ],
  [
    "Bookings and payment",
    [
      "A booking request is not confirmed until we send you written confirmation. Payment terms, accepted payment methods and amounts will be stated in your proposal, quotation or booking confirmation. Prices shown on the website may exclude VAT where this is stated. We do not currently take payments through this website, and we will tell you how to pay when we confirm your booking.",
    ],
  ],
  [
    "Cancellations and changes",
    [
      "If you need to cancel or change a booking, please tell us in writing as early as you can. We ask for reasonable notice, because we reserve time, venues and materials for each programme. The notice period and any fees that apply will be set out in your proposal, quotation or booking confirmation.",
      "If we have to reschedule or cancel a programme or event, we will let you know as soon as possible and offer you a new date or a refund of any amount you have paid for it.",
    ],
  ],
  [
    "Training content and legal information",
    [
      "Our training and website content give general information to help organisations and employees understand workplace issues. They are not legal advice. If you need advice on a specific situation, please consult a qualified legal professional.",
    ],
  ],
  [
    "Intellectual property",
    [
      "The content of this website and of our training materials, including text, images, logos and course material, belongs to Elevate Edge or its licensors. You may not copy, share or reuse it without our written permission, except for your own use in the programme you attended.",
    ],
  ],
  [
    "Use of the website",
    [
      "Please use the website lawfully and do not try to disrupt or gain unauthorised access to it. Information you send us is handled as set out in our Privacy Policy.",
    ],
  ],
  [
    "Limits on our responsibility",
    [
      "We take care to keep the website accurate and available, but we do not promise it will always be free of errors or interruptions. To the extent the law allows, Elevate Edge is not liable for indirect or consequential loss arising from your use of the website. Nothing in these terms limits any rights you have under the Consumer Protection Act or other South African law that cannot be limited.",
    ],
  ],
  [
    "Governing law",
    [
      "These terms are governed by the laws of the Republic of South Africa.",
    ],
  ],
  [
    "Changes to these terms",
    [
      "We may update these terms from time to time. The date at the top of this page shows when they were last changed.",
    ],
  ],
]

export default function TermsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        copy="The terms that apply to using the Elevate Edge website and booking our training and events."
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
            Questions about these terms? <Link className="font-bold text-[#07979a]" href="/contact">Contact us</Link>.
          </p>
        </div>
      </section>
    </main>
  )
}
