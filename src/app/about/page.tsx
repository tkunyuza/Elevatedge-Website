import Image from "next/image"
import Link from "next/link"
import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"

const values = [
    ["Mission", "Equip employees and managers with practical, expert-led training that improves the way work happens."],
    ["Vision", "Help build South African workplaces where people, performance and possibility grow together."],
    ["Integrity", "Credible expertise, clear communication and responsible practice in everything we deliver."],
    ["Impact", "We measure success by what participants can do differently after the training."],
]

const qualifications = [
    "B.Juris",
    "Honours in Human Resource Management (Labour Relations Management)",
    "Master of Business Administration (MBA)",
    "Master's in Labour Law and Employment Relations",
    "Admitted Advocate of the High Court",
    "Candidate Doctorate in Business Management (DBM)",
]

export default function AboutPage() {
    return (
        <main>
            <PageHero
                eyebrow="About Elevate Edge"
                title="Better workplaces begin with better learning."
                copy="Elevate Edge is a Black-owned, B-BBEE Level 1 South African training company helping organisations develop their people through practical, expert-led programmes built around real workplace issues."
            />
            <section className="py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
                    <div className="relative min-h-[540px] overflow-hidden rounded-[2rem]">
                        <Image
                            alt="Professionals collaborating in an Elevate Edge workshop"
                            className="object-cover"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            src="/images/leadership-workshop.png"
                        />
                    </div>
                    <div>
                        <p className="eyebrow">Who we are</p>
                        <h2 className="section-title mt-4">Experienced training, built for your workplace.</h2>
                        <p className="mt-6 leading-8 text-[#60717c]">
                            We work with companies to equip their employees with practical training that supports career growth
                            and stronger workplace practice. Our programmes focus on employee relations and the human issues that
                            shape everyday performance: fair processes, clear communication and confident decision-making.
                        </p>
                        <p className="mt-4 leading-8 text-[#60717c]">
                            Elevate Edge is led by Adv. LB Ramuedzisi, an admitted advocate of the High Court with more than 26
                            years of hands-on corporate experience in labour and employment matters, who has trained professionals
                            for many years. That experience is the foundation of every programme we offer.
                        </p>
                        <div className="mt-10 grid gap-5 sm:grid-cols-2">
                            {values.map(([title, copy]) => (
                                <div className="border-t border-[#102d3d]/15 pt-5" key={title}>
                                    <h3 className="font-extrabold text-[#071d2e]">{title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-[#60717c]">{copy}</p>
                                </div>
                            ))}
                        </div>
                        <Link className="btn-primary mt-10" href="/contact">
                            Start a conversation <Icon className="size-4" name="arrow" />
                        </Link>
                    </div>
                </div>
            </section>
            <section className="bg-[#f4f8f9] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[380px_1fr] lg:px-8">
                    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem]">
                        <Image
                            alt="Adv. Livhuwani Ramuedzisi"
                            className="object-cover object-top"
                            fill
                            sizes="(max-width: 1024px) 90vw, 380px"
                            src="/images/adv-ramuedzisi.jpg"
                        />
                    </div>
                    <div>
                        <p className="eyebrow">Our lead facilitator</p>
                        <h2 className="section-title mt-4">Adv. Livhuwani Ramuedzisi</h2>
                        <p className="mt-2 text-sm font-bold tracking-wide text-[#07979a]">
                            Advocate of the High Court · Labour and Employment Specialist
                        </p>
                        <p className="mt-6 leading-8 text-[#60717c]">
                            Adv. Ramuedzisi has more than 26 years of hands-on corporate experience in labour and employment
                            matters. She combines legal expertise with real workplace management experience, so participants learn
                            what the law requires and how to apply it in everyday situations.
                        </p>
                        <h3 className="mt-8 font-extrabold text-[#071d2e]">Qualifications</h3>
                        <ul className="mt-4 space-y-3">
                            {qualifications.map((item) => (
                                <li className="border-t border-[#102d3d]/15 pt-3 text-sm leading-6 text-[#3c4d58]" key={item}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </main>
    )
}