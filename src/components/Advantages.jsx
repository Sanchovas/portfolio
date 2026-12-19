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
import SectionLabel from './SectionLabel';

function CardHeader({ index, title, icon: Icon }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-dark">
        {index} / {title}
      </span>
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-line bg-canvas text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#1c1b1a]">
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
                  <dd className="text-[14px] font-semibold text-accent">{msg.totalValue}</dd>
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

      <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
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
    <section id="advantages" className="py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal>
          <SectionLabel index="01">{a.label}</SectionLabel>
          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 className="max-w-[46rem] text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink lg:col-span-8">
              {a.title1}
              <br className="hidden sm:block" /> {a.title2}
            </h2>
            <p className="text-[15px] leading-[1.65] text-muted lg:col-span-4 lg:pb-1.5">{a.intro}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          {/* Скорость */}
          <Reveal className="lg:col-span-7">
            <article className="lift group flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-paper p-6 sm:p-8 lg:p-9">
              <CardHeader index="01" title={a.speed.tag} icon={Zap} />

              <h3 className="mt-9 text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                {a.speed.heading}
              </h3>
              <p className="mt-3 max-w-[32rem] text-[15px] leading-[1.65] text-muted">
                {a.speed.text}
              </p>

              <div className="mt-auto pt-9">
                <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  <span>{a.speed.sprintLabel}</span>
                  <span className="text-accent-dark">{a.speed.sprintValue}</span>
                </div>
                <ol className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-5 sm:gap-2">
                  {a.speed.steps.map((step, index) => (
                    <li
                      key={step}
                      className="border border-line bg-canvas px-1.5 pb-2.5 pt-2 sm:px-3 sm:pb-3.5 sm:pt-3"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-0.5 w-full ${index < 3 ? 'bg-accent' : 'bg-ink'}`}
                      />
                      <span className="mt-2.5 block font-mono text-[9px] leading-none text-muted">
                        0{index + 1}
                      </span>
                      <span className="mt-1.5 block text-[10px] font-medium leading-tight wrap-break-word text-ink sm:text-xs">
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
            <article className="lift group flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-paper p-6 sm:p-8 lg:p-9">
              <CardHeader index="02" title={a.direct.tag} icon={UserRound} />

              <h3 className="mt-9 text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                {a.direct.heading}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">{a.direct.text}</p>

              <div className="mt-auto pt-9">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3 border border-line bg-canvas px-3.5 py-3">
                    <span className="text-[12px] leading-tight text-muted line-through decoration-accent/70 decoration-[1.5px] sm:text-[13px]">
                      {a.direct.chainOld}
                    </span>
                    <X size={15} aria-hidden="true" className="shrink-0 text-muted-light" />
                  </div>
                  <div className="flex items-center justify-between gap-3 bg-ink px-3.5 py-3 text-canvas">
                    <span className="text-[12px] font-medium leading-tight sm:text-[13px]">
                      {a.direct.chainNew}
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                  {a.direct.footnote}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Заявки в Telegram */}
          <Reveal className="lg:col-span-12" delay={130}>
            <article className="lift group overflow-hidden rounded-[4px] border border-line bg-paper">
              <div className="grid lg:grid-cols-12">
                <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10 xl:p-12">
                  <CardHeader index="03" title={a.automation.tag} icon={Send} />

                  <h3 className="mt-9 text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                    {a.automation.heading}
                  </h3>
                  <p className="mt-3 max-w-[28rem] text-[15px] leading-[1.65] text-muted">
                    {a.automation.text}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {a.automation.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center bg-accent text-[#1c1b1a]">
                          <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex items-center justify-center overflow-hidden border-t border-line bg-canvas bg-drafting p-5 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
                  <span className="pointer-events-none absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    {t.telegram.panelLabel}
                  </span>
                  <span className="pointer-events-none absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-light">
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
