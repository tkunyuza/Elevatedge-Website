import Link from "next/link"

export default function ComingSoon({
    title = "Coming soon",
    message = "We are finalising our upcoming schedule. Check back shortly, or get in touch and we will let you know as soon as dates are announced.",
}: {
    title?: string
    message?: string
}) {
    return (
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#102d3d]/10 bg-white p-10 text-center shadow-sm">
            <p className="eyebrow">Announcement</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-.03em] text-[#071d2e]">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#60717c]">{message}</p>
            <Link className="btn-primary mt-7" href="/contact">Get in touch</Link>
        </div>
    )
}