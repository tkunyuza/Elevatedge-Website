import Link from "next/link"
import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"
import { getProgrammes } from "@/lib/site-content"
import ComingSoon from "@/components/ComingSoon"

export default async function TrainingPage() {
  const programmes = await getProgrammes()
  const categories = [...new Set(programmes.map((programme) => programme.category))]

  return (
    <main>
      <PageHero eyebrow="Training & development" title="Build skills that change how work gets done." copy="Explore practical learning programmes for leaders, managers, HR teams and employees. Every module can be delivered on-site, virtually or as part of a tailored development journey." />
      <section className="bg-[#f5f7f6] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
                  <div className={`flex flex-wrap gap-2 ${categories.length > 1 ? "" : "hidden"}`}>
            <span className="rounded-full bg-[#071d2e] px-4 py-2 text-xs font-bold text-white">All programmes</span>
            {categories.map((category) => <span className="rounded-full border border-[#102d3d]/15 bg-white px-4 py-2 text-xs font-bold text-[#60717c]" key={category}>{category}</span>)}
          </div>
          {programmes.length ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {programmes.map((programme, index) => (
                <article className="panel flex min-h-[420px] flex-col p-7 transition hover:-translate-y-1 hover:shadow-xl" key={programme.id}>
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-[#edf5f4] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#07979a]">{programme.category}</span>
                    <span className="text-sm font-extrabold text-[#d6ba77]">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-8 text-2xl font-semibold tracking-[-.035em] text-[#071d2e]">{programme.title}</h2>
                      <p className="mt-4 text-sm leading-7 text-[#60717c]">{programme.overview}</p>
                      {programme.topics?.length ? <ul className="mt-5 space-y-2 text-sm text-[#3c4d58]">{programme.topics.map((topic) => <li className="flex gap-2" key={topic}><Icon className="mt-0.5 size-4 shrink-0 text-[#07979a]" name="check" />{topic}</li>)}</ul> : null}
                  <div className="mt-auto grid gap-3 border-t border-[#102d3d]/10 pt-6 text-xs font-bold text-[#3c4d58]">
                    <span className="flex items-center gap-2"><Icon className="size-4 text-[#07979a]" name="clock" />{programme.duration}</span>
                    <span className="flex items-center gap-2"><Icon className="size-4 text-[#07979a]" name="users" />{programme.audience}</span>
                  </div>
                  <Link className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#07979a]" href={`/corporate-training?programme=${programme.slug}`}>Enquire about this programme <Icon className="size-4" name="arrow" /></Link>
                </article>
              ))}
            </div>
          ) : (
                          <div className="mt-6"><ComingSoon title="Programme catalogue coming soon" message="Our full training programme catalogue is being finalised. Tell us what your organisation needs and we will recommend a tailored learning path." /></div>
          )}
        </div>
      </section>
    </main>
  )
}
