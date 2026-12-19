import { ArrowUpRight, Check } from 'lucide-react';
import { useApp } from '../lib/app-context';
import Reveal from './Reveal';
import BrandLogo from './BrandLogo';
import SectionLabel from './SectionLabel';

export default function AboutProcess() {
  const { t } = useApp();
  const a = t.about;
  const p = t.pricing;

  return (
    <section id="about" className="border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="03">{a.label}</SectionLabel>
            <h2 className="mt-6 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] wrap-break-word text-ink">
              {a.title1}
              <br />
              {a.title2}
              <br />
              <span className="text-accent">{a.titleAccent}</span>
            </h2>

            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <BrandLogo className="h-16 w-16" />
              <div>
                <p className="text-base font-semibold tracking-[-0.02em] text-ink">{a.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {a.role}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-10" delay={90}>
            <div className="space-y-5 text-[15.5px] leading-[1.72] text-muted sm:text-base">
              <p>
                <span className="font-medium text-ink">{a.lead}</span> {a.leadBody}
              </p>
              {a.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-7 border-l-2 border-accent pl-4 text-[17px] font-medium leading-[1.55] tracking-[-0.015em] text-ink sm:pl-5 sm:text-[18px]">
              {a.quote}
            </blockquote>

            <ul className="mt-7 flex flex-wrap gap-1.5" aria-label={a.stackAria}>
              {a.stack.map((item) => (
                <li
                  key={item}
                  className="border border-line bg-paper px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div id="process" className="mt-20 border-t border-line pt-12 sm:mt-24 lg:mt-28 lg:pt-14">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-dark">
                {a.processTag}
              </p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
                {a.processTitle}
              </h2>
            </div>
            <p className="max-w-[24rem] text-[15px] leading-[1.65] text-muted lg:pb-1 lg:text-right">
              {a.processIntro}
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {a.steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.number}
                delay={index * 80}
                className="group relative border-t border-ink/80 pt-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[2px] left-0 h-[5px] w-12 bg-accent transition-all duration-500 ease-out-expo group-hover:w-20"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {a.stepPrefix} {step.number} / 04
                  </span>
                  <span className="border border-line bg-paper px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.1em] text-accent-dark">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.45rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div id="pricing" className="mt-20 border-t border-line pt-12 sm:mt-24 lg:mt-28 lg:pt-14">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-dark">
                {p.tag}
              </p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
                {p.title}
              </h2>
            </div>
            <p className="max-w-[26rem] text-[15px] leading-[1.65] text-muted lg:pb-1 lg:text-right">
              {p.intro}
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-5">
            <Reveal className="lg:col-span-5">
              <article className="lift flex h-full flex-col rounded-[4px] border border-line bg-paper p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-dark">
                    {p.priceTag}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                    {p.termLabel} · {p.termValue}
                  </span>
                </div>

                <p className="mt-7 text-[15px] font-medium leading-snug text-ink">{p.priceTitle}</p>
                <p className="mt-2 text-[clamp(2rem,4vw,2.6rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                  {p.priceFrom}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{p.priceNote}</p>

                <h3 className="mt-6 text-[14px] font-semibold text-ink">{p.includedTitle}</h3>
                <ul className="mt-3 space-y-2.5">
                  {p.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center bg-accent text-[#1c1b1a]" aria-hidden="true">
                        <Check size={11} strokeWidth={2.6} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                      {p.termLabel}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent-dark">
                      {p.termValue}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={90}>
              <article className="lift flex h-full flex-col rounded-[4px] border border-line bg-paper p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-dark">
                    {p.paymentTag}
                  </span>
                  <span className="border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-accent-dark">
                    {p.paymentBadge}
                  </span>
                </div>

                <ol className="mt-6 grid gap-2 sm:grid-cols-3">
                  {p.paymentSteps.map((step) => (
                    <li key={step.number} className="border border-line bg-canvas p-3.5">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        {step.number}
                      </span>
                      <span className="mt-2 block text-[13px] font-semibold leading-tight text-ink">
                        {step.title}
                      </span>
                      <span className="mt-1.5 block text-[11.5px] leading-[1.5] text-muted">
                        {step.note}
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="mt-5 text-[14.5px] leading-[1.65] text-muted">{p.paymentText}</p>

                <div className="mt-auto pt-6">
                  <a href="#contact" className="btn btn-primary group w-full sm:w-auto">
                    {p.cta}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
