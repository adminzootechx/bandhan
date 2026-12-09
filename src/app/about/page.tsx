import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import PageShell from "@/components/ui/PageShell";
import PageHero from "@/components/ui/PageHero";
import { getPageContent } from "@/lib/pageContent/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Bandhan Tours | Trusted Travel Experts Since 2013",
  description:
    "Meet Bandhan Tours, a Thane-headquartered travel company trusted by more than 25,000 travellers for domestic, international, B2B, and Northeast India tours.",
};

export default async function AboutPage() {
  const c = await getPageContent("about");
  const num = (index: number) => String(index + 1).padStart(2, "0");
  return (
    <PageShell tone="white" className="about-page">
      <PageHero
        size="lg"
        parallax
        priority
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        description={c.hero.description}
        image={c.hero.image}
        imageAlt="Travellers driving through a mountain landscape"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
        stats={c.hero.stats}
      />

      <section className="border-b border-slate-200 py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <ScrollReveal className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                {c.intro.eyebrow}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-primary sm:text-5xl">
                {c.intro.title}
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-foreground-muted">
                {c.intro.lead}
              </p>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-5 text-base leading-8 text-foreground-muted">
                {c.intro.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-light"
                >
                  {c.intro.primaryButton}
                </Link>
                <Link
                  href="/testimonials"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-primary transition hover:border-primary"
                >
                  {c.intro.secondaryButton}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-b border-slate-200 bg-sand-light py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <ScrollReveal className="lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                {c.feeling.eyebrow}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-primary sm:text-5xl">
                {c.feeling.title}
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-foreground-muted">
                {c.feeling.copy}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-8 lg:grid-cols-12">
              <ScrollReveal className="group relative col-span-2 aspect-[1.8] overflow-hidden rounded-3xl shadow-premium sm:aspect-[2.2] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[480px]">
                <Image
                  src={c.feeling.mainImage}
                  alt="A couple looking across a mountain valley"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  {c.feeling.mainCaption}
                </span>
              </ScrollReveal>

              <ScrollReveal className="group relative col-span-1 aspect-square overflow-hidden rounded-3xl shadow-soft lg:col-span-5 lg:aspect-[1.15]">
                <Image
                  src={c.feeling.secondImage}
                  alt="A peaceful alpine lake surrounded by mountains"
                  fill
                  sizes="(max-width: 1024px) 50vw, 35vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                />
              </ScrollReveal>

              <ScrollReveal className="group relative col-span-1 aspect-square overflow-hidden rounded-3xl shadow-soft lg:col-span-5 lg:aspect-[1.15]">
                <Image
                  src={c.feeling.thirdImage}
                  alt="Friends sharing a joyful travel moment"
                  fill
                  sizes="(max-width: 1024px) 50vw, 35vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                  {c.feeling.thirdCaption}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-sand-light py-20 sm:py-28">
        <Container>
          <ScrollReveal>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                  {c.pillarsSection.eyebrow}
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold text-primary sm:text-5xl">
                  {c.pillarsSection.title}
                </h2>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-foreground-muted lg:justify-self-end">
                {c.pillarsSection.copy}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {c.pillars.map((pillar, index) => (
              <ScrollReveal key={index}>
                <Link
                  href={pillar.href || "/packages"}
                  className="group flex h-full flex-col bg-white p-7 transition hover:bg-sand/60 sm:p-8"
                >
                  <h3 className="font-heading text-lg font-bold text-primary">
                    {pillar.label}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-foreground-muted">
                    {pillar.copy}
                  </p>
                  <span className="mt-6 text-sm font-bold text-accent transition group-hover:translate-x-1">
                    Explore →
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-px bg-slate-200 lg:grid-cols-2">
            <ScrollReveal className="bg-primary p-8 text-white sm:p-12 lg:p-16">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
                {c.vision.eyebrow}
              </span>
              <h2 className="mt-5 font-heading text-3xl font-extrabold sm:text-4xl">
                {c.vision.title}
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300">
                {c.vision.copy}
              </p>
            </ScrollReveal>
            <ScrollReveal className="bg-sand/55 p-8 sm:p-12 lg:p-16">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                {c.mission.eyebrow}
              </span>
              <h2 className="mt-5 font-heading text-3xl font-extrabold text-primary sm:text-4xl">
                {c.mission.title}
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-foreground-muted">
                {c.mission.copy}
              </p>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="surface-grain relative border-b border-slate-200 bg-ink py-20 text-white sm:py-28">
        <Container>
          <ScrollReveal>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
              {c.processSection.eyebrow}
            </span>
            <h2 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
              {c.processSection.title}
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {c.process.map((item, index) => (
              <ScrollReveal key={index}>
                <div className="h-full bg-ink p-7 sm:p-8">
                  <span className="font-heading text-sm font-bold text-gold">{num(index)}</span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.copy}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-sand/55 py-20 sm:py-28">
        <Container>
          <ScrollReveal>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                  {c.standardsSection.eyebrow}
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold text-primary sm:text-5xl">
                  {c.standardsSection.title}
                </h2>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-foreground-muted lg:justify-self-end">
                {c.standardsSection.copy}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 border-t border-slate-300">
            {c.standards.map((item, index) => (
              <ScrollReveal key={index}>
                <div className="grid gap-4 border-b border-slate-300 py-7 sm:grid-cols-[90px_0.8fr_1.2fr] sm:items-start sm:py-9">
                  <span className="font-heading text-sm font-bold text-accent">{num(index)}</span>
                  <h3 className="font-heading text-xl font-bold text-primary">{item.title}</h3>
                  <p className="max-w-2xl text-sm leading-7 text-foreground-muted">{item.copy}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <ScrollReveal className="relative min-h-[320px] overflow-hidden rounded-2xl lg:col-span-5">
              <Image
                src={c.officesSection.image}
                alt="A quiet Himalayan landscape"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                {c.officesSection.eyebrow}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl">
                {c.officesSection.title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-foreground-muted">
                {c.officesSection.copy}
              </p>

              <div className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
                {c.offices.map((office, index) => (
                  <div key={index} className="h-full bg-white p-6">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent">
                      {office.role}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-bold text-primary">
                      {office.city}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-foreground-muted">
                      {office.address}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex text-sm font-bold text-primary underline decoration-gold decoration-2 underline-offset-8"
              >
                {c.officesSection.linkLabel}
              </Link>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-white py-20 sm:py-28">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col gap-5 border-b border-slate-200 pb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                  {c.reviewsSection.eyebrow}
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold text-primary sm:text-5xl">
                  {c.reviewsSection.title}
                </h2>
              </div>
              <Link
                href="/testimonials"
                className="text-sm font-bold text-primary underline decoration-gold decoration-2 underline-offset-8"
              >
                {c.reviewsSection.linkLabel}
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid border-b border-slate-200 md:grid-cols-3">
            {c.reviews.map((review, index) => (
              <ScrollReveal
                key={index}
                className="border-t border-slate-200 px-0 py-9 md:border-l md:border-t-0 md:px-8 first:md:border-l-0 first:md:pl-0 last:md:pr-0"
              >
                <div className="text-sm tracking-[0.2em] text-gold" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <blockquote className="mt-5 text-base leading-8 text-foreground-muted">
                  “{review.quote}”
                </blockquote>
                <p className="mt-7 font-heading text-base font-bold text-primary">{review.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-foreground-muted">
                  {review.trip}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                  {c.cta.eyebrow}
                </span>
                <h2 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold text-primary sm:text-5xl">
                  {c.cta.title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted">
                  {c.cta.copy}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/plan-a-custom-trip"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white transition hover:bg-accent-dark"
                >
                  {c.cta.primaryButton}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-primary px-7 py-3.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
                >
                  {c.cta.secondaryButton}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}
