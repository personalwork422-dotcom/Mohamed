import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, Instagram, MoveUpRight } from "lucide-react";
import { getProposal, pricing, proposals } from "@/data/proposals";
import { VideoSection } from "@/components/VideoSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(proposals).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const proposal = getProposal(slug);
  if (!proposal) return { title: "Proposal not found", robots: { index: false, follow: false } };
  return {
    title: `A Website Proposal for ${proposal.name}`,
    description: `A personalised website proposal for ${proposal.name}.`,
    robots: { index: false, follow: false },
  };
}

const money = (value: number) => `${value.toLocaleString("en-US")} EGP`;

// Every WhatsApp tap on this site reaches the site owner, not the teacher.
const CONTACT_PHONE = "01129022291";

export default async function ProposalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proposal = getProposal(slug);
  if (!proposal) notFound();

  const whatsappNumber = `20${CONTACT_PHONE.replace(/^0/, "")}`;
  const whatsappMessage = encodeURIComponent(`Hello, I've reviewed the website proposal for ${proposal.name}. I'd like to discuss the idea and learn more about the project.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="overflow-hidden">
      <header className="container-wide flex h-[82px] items-center justify-between border-b rule">
        <a href="#top" className="text-sm font-bold tracking-[.16em]">WEBSITE <span className="text-acid">PROPOSAL</span></a>
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[.16em] text-muted"><span className="hidden sm:inline">Personal presentation</span><span className="h-1 w-1 rounded-full bg-acid" /> Website proposal</div>
      </header>

      <section id="top" className="container-wide relative grid min-h-[690px] items-center gap-12 py-24 lg:grid-cols-[1.35fr_.65fr] lg:py-32">
        <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full border rule opacity-40" />
        <div className="relative z-10">
          <p className="eyebrow reveal">A personal proposal / 2027 intake</p>
          <h1 className="display reveal reveal-delay mt-8 max-w-4xl text-[clamp(4.2rem,11vw,9.4rem)] font-semibold">A better<br />way to <span className="text-acid">learn.</span></h1>
          <p className="mt-9 max-w-xl text-lg leading-8 text-muted">A digital experience shaped around the way you teach, the students you support, and the next stage of your English courses.</p>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#proposal" className="inline-flex items-center gap-3 bg-acid px-6 py-4 text-xs font-bold uppercase tracking-[.13em] text-ink transition hover:bg-paper">Explore the proposal <ArrowDown size={15} /></a>
            <span className="text-xs text-muted">Prepared for <strong className="ml-1 font-medium text-paper">{proposal.name}</strong></span>
          </div>
        </div>
        <div className="relative z-10 border-l rule pl-8 lg:ml-6 lg:pl-10">
          <p className="eyebrow">The focus</p>
          <p className="mt-6 text-3xl font-medium leading-tight tracking-[-.05em]">English, made<br />more accessible.</p>
          <div className="mt-10 space-y-5 border-t rule pt-6 text-sm">
            <div className="flex justify-between gap-4"><span className="text-muted">Subject</span><span>{proposal.subject}</span></div>
            <div className="flex justify-between gap-4"><span className="text-muted">Audience</span><span>2027 students</span></div>
          </div>
          <div className="mt-10 text-[10px] uppercase tracking-[.18em] text-muted">A proposal built around your teaching</div>
        </div>
      </section>

      <section id="proposal" className="border-y rule bg-[#171815]">
        <div className="container-wide grid gap-8 py-7 md:grid-cols-[1fr_2fr] md:items-center">
          <span className="eyebrow">The opportunity</span>
          <p className="max-w-3xl text-xl leading-8 text-paper">Your Instagram post already introduces your English classes and gives students a direct way to contact you. The next step is bringing the essential information into one clear, organised online destination.</p>
        </div>
      </section>

      <section className="container-wide py-28 md:py-36">
        <SectionHeading number="01" title="What I noticed" subtitle="A starting point, based on the Instagram material shared." />
        <div className="mt-16 grid gap-0 md:grid-cols-3">
          {proposal.currentPresence.map((item, index) => (
            <article key={item.title} className="border-t rule py-7 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <span className="text-xs text-acid">0{index + 1}</span>
              <h3 className="mt-8 max-w-xs text-2xl font-medium leading-tight tracking-[-.04em]">{item.title}</h3>
              <p className="mt-5 max-w-sm text-sm leading-7 text-muted">{item.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 border-l-2 border-acid pl-4 text-xs leading-6 text-muted">These observations are limited to the supplied Instagram post; they are not assumptions about your full online presence.</p>
      </section>

      <section className="bg-paper py-28 text-ink md:py-36">
        <div className="container-wide">
          <SectionHeading number="02" title="What I'd build" subtitle="A focused website that makes the next step clear for every student." light />
          <div className="mt-16 divide-y divide-black/15 border-y border-black/15">
            {proposal.proposedFeatures.map((feature) => (
              <article key={feature.number} className="grid gap-5 py-8 md:grid-cols-[90px_1fr_1fr] md:items-start">
                <span className="text-sm text-black/45">{feature.number}</span>
                <h3 className="max-w-md text-2xl font-medium tracking-[-.045em] md:text-3xl">{feature.title}</h3>
                <p className="max-w-lg text-sm leading-7 text-black/60">{feature.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-wide py-28 md:py-36">
        <SectionHeading number="03" title="Real work" subtitle="A look at the quality and detail behind the build." />
        <div className="mt-14 overflow-hidden border rule bg-[#171815]">
          <div className="flex items-center justify-between border-b rule px-5 py-4 md:px-8">
            <span className="text-[10px] uppercase tracking-[.18em] text-muted">Project demonstration</span>
            <span className="border border-acid/50 px-3 py-1 text-[9px] uppercase tracking-[.14em] text-acid">Concept demo — sample data</span>
          </div>
          <div className="grid min-h-[330px] items-center gap-10 p-8 md:grid-cols-2 md:p-14">
            <div>
              <p className="eyebrow">Built with purpose</p>
              <h3 className="mt-6 max-w-lg text-4xl font-medium leading-[1.02] tracking-[-.06em] md:text-6xl">The experience<br />behind the screen.</h3>
              <p className="mt-6 max-w-md text-sm leading-7 text-muted">This space is reserved for a real product screenshot or walkthrough. The final proposal should only display verified project captures, never a fabricated client result.</p>
            </div>
            <div className="relative flex min-h-[220px] items-center justify-center border rule bg-[#10110f] p-8">
              <div className="w-full max-w-xs border rule p-5">
                <div className="flex items-center justify-between"><span className="text-[9px] tracking-[.14em] text-muted">LEARNING SPACE</span><span className="h-2 w-2 rounded-full bg-acid" /></div>
                <div className="mt-8 h-2 w-2/3 bg-paper/80" /><div className="mt-3 h-2 w-1/2 bg-paper/20" />
                <div className="mt-8 grid grid-cols-2 gap-2"><div className="h-14 border rule p-2"><div className="h-1 w-1/2 bg-acid" /></div><div className="h-14 border rule p-2"><div className="h-1 w-1/2 bg-paper/40" /></div></div>
                <div className="mt-3 h-7 bg-acid" />
              </div>
              <span className="absolute bottom-3 right-4 text-[8px] uppercase tracking-[.16em] text-muted">Illustrative layout / not a live platform</span>
            </div>
          </div>
        </div>
      </section>

      <section id="concept-video" className="container-wide py-28 md:py-36">
        <SectionHeading number="04" title="See the concept in action" subtitle="A short walkthrough of the proposed website experience, from the first page to the student area." />
        <div className="mt-14">
          <VideoSection src={proposal.demoVideo ?? "/videos/website-demo.mp4"} captions="/videos/website-demo.vtt" />
        </div>
      </section>

      <section className="border-y rule bg-[#171815] py-28 md:py-36">
        <div className="container-wide">
          <SectionHeading number="05" title="How it works" subtitle="A straightforward process, from first conversation to a finished website." />
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              ["01", "We talk", "A short conversation about your teaching system, students, and requirements."],
              ["02", "We plan", "We define the structure, features, and experience your students need."],
              ["03", "We build", "A website is developed around your academy and the way you teach."],
            ].map(([number, title, detail]) => <article key={number} className="border-t rule pt-6"><span className="eyebrow">{number}</span><h3 className="mt-8 text-3xl font-medium tracking-[-.05em]">{title}</h3><p className="mt-4 max-w-xs text-sm leading-7 text-muted">{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="container-wide py-28 md:py-36">
        <SectionHeading number="06" title="The investment" subtitle="A clear one-time development fee, with optional ongoing maintenance." />
        <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-[1.3fr_.7fr]">
          <div className="bg-[#171815] p-8 md:p-12">
            <p className="eyebrow">Website development</p>
            <p className="mt-8 text-[clamp(3.4rem,8vw,6.5rem)] font-medium leading-none tracking-[-.08em]">{money(pricing.development)}</p>
            <p className="mt-5 text-sm text-muted">One-time payment</p>
            <div className="mt-12 border-t rule pt-5 text-xs uppercase tracking-[.14em] text-muted">One-time project investment</div>
          </div>
          <div className="bg-[#20211d] p-8 md:p-12">
            <p className="eyebrow">Ongoing care</p>
            <p className="mt-8 text-[clamp(2.8rem,6vw,4.5rem)] font-medium leading-none tracking-[-.08em]">{money(pricing.maintenance)}<span className="ml-2 text-base tracking-normal text-muted">/ month</span></p>
            <p className="mt-5 text-sm leading-7 text-muted">Monthly maintenance package, billed separately from the initial website development payment.</p>
            <div className="mt-12 border-t rule pt-5 text-xs uppercase tracking-[.14em] text-muted">Recurring monthly payment</div>
          </div>
        </div>
        <p className="mt-5 text-xs leading-6 text-muted">Maintenance is separate from the one-time development fee. Its exact scope can be agreed together before the project begins.</p>
      </section>

      <section className="bg-acid py-24 text-ink md:py-32">
        <div className="container-wide">
          <p className="text-[10px] uppercase tracking-[.2em]">The next step</p>
          <h2 className="mt-8 max-w-4xl text-[clamp(3.2rem,9vw,8rem)] font-semibold leading-[.9] tracking-[-.08em]">Let's build<br />something that<br />works for students.</h2>
          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-black/20 pt-7 sm:flex-row sm:items-end">
            <div><p className="text-sm">Have a project in mind?</p><p className="mt-2 text-sm text-black/60">Let's talk through what your students need.</p></div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-4 bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[.13em] text-paper transition hover:bg-black">Let's talk on WhatsApp <MoveUpRight size={16} /></a>
          </div>
          <p className="mt-8 text-xs text-black/65">WhatsApp: {CONTACT_PHONE}</p>
        </div>
      </section>

      <footer className="container-wide flex flex-col justify-between gap-5 py-8 text-[10px] uppercase tracking-[.14em] text-muted sm:flex-row">
        <span>WEBSITE PROPOSAL</span>
        <div className="flex gap-6"><a href={proposal.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-paper"><Instagram size={13} /> Instagram</a><span>Prepared for {proposal.displayName}</span></div>
        <span>Personal website proposal</span>
      </footer>
    </main>
  );
}

function SectionHeading({ number, title, subtitle, light = false }: { number: string; title: string; subtitle: string; light?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-[100px_1fr]">
      <span className={`eyebrow ${light ? "!text-black/50" : ""}`}>{number} / 06</span>
      <div><h2 className="text-[clamp(2.8rem,6vw,5.4rem)] font-medium leading-[.95] tracking-[-.07em]">{title}</h2><p className={`mt-6 max-w-xl text-sm leading-7 ${light ? "text-black/60" : "text-muted"}`}>{subtitle}</p></div>
    </div>
  );
}
