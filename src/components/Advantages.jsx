import {
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronLeft,
  MoreVertical,
  Search,
  Send,
  UserRound,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../lib/app-context';
import Reveal from './Reveal';
import SectionHeader from './ui/SectionHeader';

function CardHeader({ index, title, icon: Icon }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="mono-label text-accent-dark">
        {index} / {title}
      </span>
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-line bg-canvas text-ink transition-colors duration-150 ease-out-expo group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
    </div>
  );
}

function TelegramChat() {
  const { t } = useApp();
  const tg = t.telegram;
  const msg = tg.message;

  return (
    <div className="relative mt-5 w-full max-w-[420px] lg:mt-2">
      <div
        role="group"
        aria-label={tg.windowAria}
        className="tg-window overflow-hidden rounded-[14px] shadow-[0_30px_60px_-30px_rgba(16,35,47,0.55)]"
      >
        {/* Шапка чата */}
        <div className="tg-header flex items-center gap-2.5 px-3 py-2.5">
          <ChevronLeft
            size={18}
            strokeWidth={2.2}
            className="tg-icon -ml-0.5 shrink-0"
            aria-hidden="true"
          />
          <span className="tg-avatar relative grid h-9 w-9 shrink-0 place-items-center rounded-full">
            <Send size={15} aria-hidden="true" />
            <span
              className="tg-online absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full"
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-semibold leading-tight">{tg.chatName}</p>
            <p className="tg-header-sub mt-0.5 text-[11px] leading-none">{tg.botLabel}</p>
          </div>
          <Search size={17} className="tg-icon shrink-0" aria-hidden="true" />
          <MoreVertical size={17} className="tg-icon -mr-0.5 shrink-0" aria-hidden="true" />
        </div>

        {/* Фон чата */}
        <div className="tg-chat px-3 pb-4 pt-3.5 sm:px-4">
          <div className="flex justify-center">
            <span className="tg-date-pill">{tg.today}</span>
          </div>

          <div className="mt-4 flex items-end gap-2">
            <div className="tg-bubble max-w-[92%] rounded-[12px] rounded-tl-none px-3.5 pb-1.5 pt-2.5">
              <p className="tg-bubble-title font-mono text-[9px] uppercase tracking-[0.13em]">
                {msg.title}
              </p>
              <dl className="mt-1.5 space-y-0.5 text-[12.5px] leading-[1.5]">
                {msg.rows.map((row) => (
                  <div key={row.label} className="flex flex-wrap gap-x-1.5">
                    <dt className="tg-label shrink-0">{row.label}:</dt>
                    <dd className={`font-medium${row.mono ? ' font-mono tabular-nums' : ''}`}>
                      {row.value}
                    </dd>
                  </div>
                ))}
                <div className="!mt-2 flex flex-wrap items-baseline gap-x-1.5 border-t border-black/[0.08] pt-1.5 dark:border-white/10">
                  <dt className="tg-label shrink-0">{msg.totalLabel}:</dt>
                  <dd className="text-[14px] font-semibold text-accent-dark">{msg.totalValue}</dd>
                </div>
              </dl>
              <div className="mt-1 flex items-center justify-end gap-1">
                <span className="tg-time">{tg.time}</span>
                <CheckCheck size={14} strokeWidth={2.2} className="tg-ticks" aria-hidden="true" />
              </div>
            </div>
          </div>

          <p className="tg-muted mt-3 pl-1 font-mono text-[9px] uppercase tracking-[0.12em]">
            {tg.delivered}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 mono-label text-muted">
        <span>{tg.source}</span>
        <span className="hidden sm:inline">{tg.recipient}</span>
      </div>
    </div>
  );
}

export default function Advantages() {
  const { t } = useApp();
  const a = t.advantages;

  return (
    <section id="advantages" className="py-section">
      <div className="wrap">
        <Reveal>
          <SectionHeader
            index="02"
            label={a.label}
            title={
              <>
                {a.title1}
                <br className="hidden sm:block" /> {a.title2}
              </>
            }
            description={a.intro}
            titleClassName="max-w-[46rem]"
          />
        </Reveal>

        <div className="mt-stack grid gap-grid lg:grid-cols-12">
          {/* Скорость */}
          <Reveal className="lg:col-span-7">
            <article className="card lift group flex h-full flex-col overflow-hidden p-card">
              <CardHeader index="01" title={a.speed.tag} icon={Zap} />

              <h3 className="mt-8 text-h3 text-ink">
                {a.speed.heading}
              </h3>
              <p className="mt-3 max-w-[32rem] text-body text-muted">
                {a.speed.text}
              </p>

              <div className="mt-auto pt-8">
                <div className="mono-label flex items-center justify-between gap-3 text-muted">
                  <span>{a.speed.sprintLabel}</span>
                  <span className="text-accent-dark">{a.speed.sprintValue}</span>
                </div>
                <ol className="mt-3 grid grid-cols-3 gap-x-1 gap-y-1.5 sm:grid-cols-5 sm:gap-2">
                  {a.speed.steps.map((step, index) => (
                    <li
                      key={step}
                      className="border border-line bg-canvas px-1 pb-2.5 pt-2 sm:px-3 sm:pb-3.5 sm:pt-3"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-0.5 w-full ${index < 3 ? 'bg-accent' : 'bg-ink'}`}
                      />
                      <span className="mono-label mt-2.5 block text-muted">
                        0{index + 1}
                      </span>
                      <span className="mt-1.5 block text-caption font-medium wrap-break-word text-ink sm:text-small">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </Reveal>

          {/* Прямая работа */}
          <Reveal className="lg:col-span-5" delay={90}>
            <article className="card lift group flex h-full flex-col overflow-hidden p-card">
              <CardHeader index="02" title={a.direct.tag} icon={UserRound} />

              <h3 className="mt-8 text-h3 text-ink">
                {a.direct.heading}
              </h3>
              <p className="mt-3 text-body text-muted">{a.direct.text}</p>

              <div className="mt-auto pt-8">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3 border border-line bg-canvas px-3.5 py-3">
                    <span className="text-caption text-muted line-through decoration-accent/70 decoration-[1.5px] sm:text-small">
                      {a.direct.chainOld}
                    </span>
                    <X size={15} aria-hidden="true" className="shrink-0 text-muted-light" />
                  </div>
                  <div className="flex items-center justify-between gap-3 bg-ink px-3.5 py-3 text-canvas">
                    <span className="text-caption font-medium sm:text-small">
                      {a.direct.chainNew}
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-canvas transition-transform duration-150 ease-out-expo motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
                <p className="mono-label mt-3 text-muted">
                  {a.direct.footnote}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Заявки в Telegram */}
          <Reveal className="lg:col-span-12" delay={130}>
            <article className="card lift group overflow-hidden">
              <div className="grid lg:grid-cols-12">
                <div className="flex flex-col p-card lg:col-span-5">
                  <CardHeader index="03" title={a.automation.tag} icon={Send} />

                  <h3 className="mt-8 text-h3 text-ink">
                    {a.automation.heading}
                  </h3>
                  <p className="mt-3 max-w-[28rem] text-body text-muted">
                    {a.automation.text}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {a.automation.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-small text-ink">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center bg-accent text-on-accent">
                          <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex items-center justify-center overflow-hidden border-t border-line bg-canvas bg-drafting p-card lg:col-span-7 lg:border-l lg:border-t-0">
                  <span className="mono-label pointer-events-none absolute left-4 top-4 text-muted">
                    {t.telegram.panelLabel}
                  </span>
                  <span className="mono-label pointer-events-none absolute right-4 top-4 text-muted">
                    {t.telegram.live}
                  </span>

                  <TelegramChat />
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
