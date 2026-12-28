import { ArrowUpRight, Check } from 'lucide-react';
import { useApp } from '../lib/app-context';
import Reveal from './Reveal';
import BrandLogo from './BrandLogo';
import SectionLabel from './SectionLabel';
import Tag from './ui/Tag';

function DetailSectionHeader({ tag, title, description, descriptionWidth }) {
  return (
    <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="mono-label text-accent-dark">{tag}</p>
        <h2 className="mt-4 text-h2 text-ink">{title}</h2>
      </div>
      <p className={`text-body text-muted lg:pb-1 lg:text-right ${descriptionWidth}`}>
        {description}
      </p>
    </Reveal>
  );
}

export default function AboutProcess() {
  const { t } = useApp();
  const a = t.about;
  const p = t.pricing;

  return (
    <section id="about" className="border-t border-line py-section">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="03">{a.label}</SectionLabel>
            <h2 className="mt-6 text-h2 wrap-break-word text-ink">
              {a.title1}
              <br />
              {a.title2}
              <br />
              <span className="text-accent">{a.titleAccent}</span>
            </h2>

            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <BrandLogo className="h-10" />
              <div>
                <p className="text-body font-semibold tracking-[-0.02em] text-ink">{a.name}</p>
                <p className="mono-label mt-1 text-muted">
                  {a.role}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-10" delay={90}>
            <div className="space-y-5 text-body text-muted">
              <p>
                <span className="font-medium text-ink">{a.lead}</span> {a.leadBody}
              </p>
              {a.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-accent pl-4 text-lead font-medium text-ink sm:pl-6">
              {a.quote}
            </blockquote>

            <ul className="mt-8 flex flex-wrap gap-1.5" aria-label={a.stackAria}>
              {a.stack.map((item) => (
                <Tag as="li" key={item} tone="paper" className="py-1.5">
                  {item}
                </Tag>
              ))}
            </ul>
          </Reveal>
        </div>

        <div id="process" className="mt-section border-t border-line pt-12 lg:pt-16">
          <DetailSectionHeader
            tag={a.processTag}
            title={a.processTitle}
            description={a.processIntro}
            descriptionWidth="max-w-[24rem]"
          />

          <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {a.steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.number}
                delay={index * 50}
                className="group relative border-t border-ink/80 pt-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[2px] left-0 h-[5px] w-12 bg-accent transition-[width] duration-250 ease-out-expo motion-safe:group-hover:w-20"
                />
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <span className="mono-label text-muted">
                    {a.stepPrefix} {step.number} / 04
                  </span>
                  <span className="mono-label border border-line bg-paper px-2 py-1 text-accent-dark">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-h3 text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-small text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div id="pricing" className="mt-section border-t border-line pt-12 lg:pt-16">
          <DetailSectionHeader
            tag={p.tag}
            title={p.title}
            description={p.intro}
            descriptionWidth="max-w-[26rem]"
          />

          <div className="mt-8 grid gap-grid lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <article className="card lift flex h-full flex-col p-card">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <span className="mono-label text-accent-dark">
                    {p.priceTag}
                  </span>
                  <span className="mono-label text-muted">
                    {p.termLabel} · {p.termValue}
                  </span>
                </div>

                <p className="mt-7 text-body font-medium text-ink">{p.priceTitle}</p>
                <p className="mt-2 text-h2 text-ink">
                  {p.priceFrom}
                </p>
                <p className="mt-3 text-small text-muted">{p.priceNote}</p>

                <h3 className="mt-6 text-body font-semibold text-ink">{p.includedTitle}</h3>
                <ul className="mt-3 space-y-3">
                  {p.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-small text-ink">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center bg-accent text-on-accent" aria-hidden="true">
                        <Check size={11} strokeWidth={2.6} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line pt-4">
                    <span className="mono-label text-muted">
                      {p.termLabel}
                    </span>
                    <span className="mono-label text-accent-dark">
                      {p.termValue}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={90}>
              <article className="card lift flex h-full flex-col p-card">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <span className="mono-label text-accent-dark">
                    {p.paymentTag}
                  </span>
                  <Tag tone="accent">{p.paymentBadge}</Tag>
                </div>

                <ol className="mt-6 grid gap-2 sm:grid-cols-3">
                  {p.paymentSteps.map((step) => (
                    <li key={step.number} className="border border-line bg-canvas p-4">
                      <span className="mono-label text-muted">
                        {step.number}
                      </span>
                      <span className="mt-2 block text-small font-semibold text-ink">
                        {step.title}
                      </span>
                      <span className="mt-1.5 block text-caption text-muted">
                        {step.note}
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="mt-5 text-body text-muted">{p.paymentText}</p>

                <div className="mt-auto pt-6">
                  <a href="#contact" className="btn btn-primary group w-full sm:w-auto">
                    {p.cta}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-150 ease-out-expo motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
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
