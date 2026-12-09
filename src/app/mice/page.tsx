import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  Headphones,
  MapPin,
  Plane,
  Presentation,
  Receipt,
  ShieldCheck,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import MiceHero from "@/components/mice/MiceHero";
import MiceEnquiryForm from "@/components/mice/MiceEnquiryForm";
import CorporateDeskContact from "@/components/mice/CorporateDeskContact";
import { getPageContent } from "@/lib/pageContent/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Corporate & MICE Travel | Bandhan Tours",
  description:
    "End-to-end meetings, incentives, conferences and exhibitions management by Bandhan Tours, including travel, venues, delegate operations and on-site delivery.",
  alternates: { canonical: "/mice" },
};

const solutionIcons = [Building2, Users, Presentation, FileCheck2, Bus, Headphones];
const capabilityIcons = [Plane, Presentation, ClipboardList];
const experienceIcons = [CalendarCheck, ClipboardList, Headphones];
const governanceIcons = [Users, Receipt, ShieldCheck, FileCheck2];
const promiseIcons = [CalendarCheck, Receipt, ShieldCheck];
const pick = <T,>(list: T[], index: number) => list[index % list.length];

const serviceIcons = [Building2, Plane, Bus, FileCheck2, UtensilsCrossed, Headphones];

export default async function MicePage() {
  const c = await getPageContent("mice");
  const num = (index: number) => String(index + 1).padStart(2, "0");
  return (
    <PageShell tone="white">
      <MiceHero content={c.hero} />

        <section className="border-b border-primary/10 py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <ScrollReveal className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {c.intro.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.intro.title}
                </h2>
              </ScrollReveal>
              <ScrollReveal className="lg:col-span-7">
                <div className="space-y-5 text-base leading-8 text-foreground-muted">
                  {c.intro.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
              </ScrollReveal>
            </div>

            <dl className="mt-14 grid grid-cols-2 border-l border-t border-primary/15 lg:grid-cols-4">
              {c.intro.facts.map((fact, index) => (
                <div key={index} className="border-b border-r border-primary/15 p-5 sm:p-7">
                  <dt className="text-xs leading-5 text-foreground-muted">{fact.label}</dt>
                  <dd className="mt-2 font-heading text-xl font-bold text-primary sm:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <section className="bg-[#f5f5f2] py-20 sm:py-24 lg:py-28">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {c.solutionsSection.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.solutionsSection.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-foreground-muted">
                  {c.solutionsSection.copy}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-12 grid border-l border-t border-primary/15 sm:grid-cols-2 lg:grid-cols-3">
              {c.solutions.map((solution, index) => { const SolutionIcon = pick(solutionIcons, index); return (
                <ScrollReveal key={index}>
                  <article className="h-full border-b border-r border-primary/15 bg-white p-7 sm:p-8">
                    <SolutionIcon size={22} className="text-accent" aria-hidden="true" />
                    <h3 className="mt-5 font-heading text-lg font-bold text-primary">{solution.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-foreground-muted">{solution.copy}</p>
                  </article>
                </ScrollReveal>
              ); })}
            </div>
          </Container>
        </section>

        <section className="border-b border-primary/10 py-20 sm:py-24 lg:py-28">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {c.programmesSection.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.programmesSection.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-foreground-muted">
                  {c.programmesSection.copy}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-12 grid border-l border-t border-primary/15 md:grid-cols-2">
              {c.programmes.map((programme, index) => (
                <ScrollReveal key={index}>
                  <article className="h-full border-b border-r border-primary/15 bg-[#f5f5f2] p-7 sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-heading text-2xl font-bold text-primary">{programme.title}</h3>
                      <span className="text-xs font-bold text-accent">{num(index)}</span>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-foreground-muted">{programme.copy}</p>
                    <ul className="mt-7 space-y-3 border-t border-primary/10 pt-5">
                      {programme.examples.map((example, exampleIndex) => (
                        <li key={exampleIndex} className="flex items-center gap-3 text-sm font-medium text-primary/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        <section id="capabilities" className="scroll-mt-24 bg-primary py-20 text-white sm:py-24 lg:py-28">
          <Container>
            <ScrollReveal>
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{c.capabilitiesSection.eyebrow}</p>
                  <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                    {c.capabilitiesSection.title}
                  </h2>
                </div>
                <p className="max-w-xl text-base leading-8 text-white/65 lg:justify-self-end">
                  {c.capabilitiesSection.copy}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-12 grid gap-px overflow-hidden border border-white/15 bg-white/15 lg:grid-cols-3">
              {c.capabilities.map((group, index) => { const GroupIcon = pick(capabilityIcons, index); return (
                <ScrollReveal key={index} className="bg-primary">
                  <article className="h-full p-7 sm:p-8">
                    <GroupIcon size={24} className="text-gold" aria-hidden="true" />
                    <h3 className="mt-6 font-heading text-xl font-bold">{group.title}</h3>
                    <p className="mt-3 min-h-14 text-sm leading-7 text-white/60">{group.copy}</p>
                    <ul className="mt-7 space-y-4 border-t border-white/15 pt-6">
                      {group.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex gap-3 text-sm leading-6 text-white/80">
                          <Check size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              ); })}
            </div>
          </Container>
        </section>

        <section className="bg-[#f5f5f2] py-20 sm:py-24 lg:py-28">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {c.experienceSection.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.experienceSection.title}
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {c.experience.map((item, index) => { const ItemIcon = pick(experienceIcons, index); return (
                <ScrollReveal key={index}>
                  <article className="h-full border-t-2 border-primary bg-white px-6 py-8">
                    <ItemIcon size={22} className="text-accent" aria-hidden="true" />
                    <h3 className="mt-5 font-heading text-lg font-bold text-primary">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-foreground-muted">{item.copy}</p>
                  </article>
                </ScrollReveal>
              ); })}
            </div>

            <ScrollReveal>
              <p className="mt-12 max-w-3xl border-l-2 border-accent pl-6 font-heading text-lg leading-9 text-primary sm:text-xl">
                {c.experienceSection.quote}
              </p>
            </ScrollReveal>
          </Container>
        </section>

        <section className="border-b border-primary/10 py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-stretch lg:gap-16">
              <ScrollReveal className="relative min-h-[420px] overflow-hidden rounded-xl lg:min-h-[620px]">
                <Image
                  src={c.governanceSection.image}
                  alt="Corporate delegates speaking during a conference networking session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ScrollReveal>

              <ScrollReveal className="lg:py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{c.governanceSection.eyebrow}</p>
                <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.governanceSection.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-foreground-muted">
                  {c.governanceSection.copy}
                </p>

                <div className="mt-9 border-t border-primary/15">
                  {c.governance.map((control, index) => { const ControlIcon = pick(governanceIcons, index); return (
                    <article key={index} className="flex gap-4 border-b border-primary/15 py-6">
                      <ControlIcon size={21} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <div>
                        <h3 className="font-heading text-lg font-bold text-primary">{control.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-foreground-muted">{control.copy}</p>
                      </div>
                    </article>
                  ); })}
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        <section className="bg-[#f5f5f2] py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <ScrollReveal className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{c.destinationsSection.eyebrow}</p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.destinationsSection.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-foreground-muted">
                  {c.destinationsSection.copy}
                </p>
                <div className="mt-8 flex items-start gap-3 rounded-lg border border-primary/15 bg-white p-5">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-sm leading-7 text-foreground-muted">
                    {c.destinationsSection.note}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal className="lg:col-span-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  {c.destinationGroups.map((group, groupIndex) => (
                    <div key={groupIndex} className="border-t-2 border-primary bg-white px-6 py-7">
                      <h3 className="font-heading text-lg font-bold text-primary">{group.heading}</h3>
                      <ul className="mt-5 divide-y divide-primary/10">
                        {group.destinations.map((destination, index) => {
                          const DestinationIcon = serviceIcons[index % serviceIcons.length];
                          return (
                            <li key={index} className="flex items-center gap-3 py-3 text-sm text-foreground-muted">
                              <DestinationIcon size={15} className="shrink-0 text-accent" aria-hidden="true" />
                              {destination}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        <section className="border-b border-primary/10 py-20 sm:py-24 lg:py-28">
          <Container>
            <ScrollReveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{c.processSection.eyebrow}</p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.processSection.title}
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-12 border-t border-primary/20">
              {c.process.map((item, index) => (
                <ScrollReveal key={index}>
                  <article className="grid gap-3 border-b border-primary/20 py-6 sm:grid-cols-[4rem_0.8fr_1.4fr] sm:items-start sm:gap-8 sm:py-8">
                    <span className="text-xs font-bold text-accent">{num(index)}</span>
                    <h3 className="font-heading text-lg font-bold text-primary">{item.title}</h3>
                    <p className="max-w-2xl text-sm leading-7 text-foreground-muted">{item.copy}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-b border-primary/10 py-16 sm:py-20">
          <Container>
            <ScrollReveal>
              <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{c.clientsSection.eyebrow}</p>
                  <h2 className="mt-4 font-heading text-2xl font-bold tracking-[-0.025em] text-primary sm:text-3xl">
                    {c.clientsSection.title}
                  </h2>
                </div>
                <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4">
                  {c.clients.filter((client) => client.logoImage).map((client, index) => (
                    <li key={index} className="relative h-14">
                      <Image
                        src={client.logoImage}
                        alt={client.name}
                        fill
                        sizes="(max-width: 640px) 40vw, 160px"
                        className="object-contain object-left grayscale transition duration-300 hover:grayscale-0 sm:object-center"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </Container>
        </section>

        <section id="enquiry" className="scroll-mt-24 bg-[#f5f5f2] py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-16">
              <ScrollReveal className="lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{c.enquirySection.eyebrow}</p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.enquirySection.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-foreground-muted">
                  {c.enquirySection.copy}
                </p>

                <div className="mt-8 space-y-4 border-t border-primary/15 pt-7 text-sm">
                  {c.enquirySection.promises.map((promise, index) => { const PromiseIcon = pick(promiseIcons, index); return (
                    <div key={index} className="flex gap-3">
                      <PromiseIcon size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <p className="leading-6 text-foreground-muted">{promise}</p>
                    </div>
                  ); })}
                </div>

                <div className="mt-8 border-t border-primary/15 pt-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-foreground-light">{c.enquirySection.deskLabel}</p>
                  <CorporateDeskContact />
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <MiceEnquiryForm />
              </ScrollReveal>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <ScrollReveal>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{c.faqSection.eyebrow}</p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.025em] text-primary sm:text-4xl">
                  {c.faqSection.title}
                </h2>
              </ScrollReveal>

              <div className="border-t border-primary/15">
                {c.faqs.map((faq, index) => (
                  <details key={index} className="group border-b border-primary/15">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left font-heading text-base font-semibold text-primary marker:content-none">
                      {faq.question}
                      <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="max-w-2xl pb-7 pr-10 text-sm leading-7 text-foreground-muted">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-primary py-16 text-white sm:py-20">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{c.cta.eyebrow}</p>
                <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold sm:text-4xl">
                  {c.cta.title}
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="#enquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark">
                  {c.cta.primaryButton} <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-primary">
                  {c.cta.secondaryButton}
                </Link>
              </div>
            </div>
          </Container>
        </section>
    </PageShell>
  );
}
