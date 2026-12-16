import { ArrowDown, ArrowUpRight } from 'lucide-react';
import KitchenCalculator from './KitchenCalculator';

const FACTS = [
  { value: '3–5', unit: 'дней', label: 'от брифа до запуска' },
  { value: '0', unit: 'посредников', label: 'прямая работа со мной' },
  { value: '24/7', unit: 'Telegram', label: 'заявки приходят мгновенно' },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="wrap relative pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10 xl:gap-16">
          <div className="min-w-0 lg:pt-7">
            <div className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
              <span className="h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
              <span>Вайбкодер · сайты для бизнеса</span>
              <span className="hidden h-px w-10 bg-line-strong sm:block" aria-hidden="true" />
              <span className="hidden text-ink sm:inline">2026</span>
            </div>

            <h1
              className="hero-rise mt-6 text-[clamp(2.2rem,9vw,3.5rem)] font-semibold leading-[0.97] tracking-[-0.045em] text-ink lg:text-[clamp(3rem,5vw,4rem)]"
              style={{ animationDelay: '80ms' }}
            >
              <span className="block">Сайты для ремонта</span>
              <span className="block">и мебели —</span>
              <span className="relative inline-block pb-1 text-accent">
                за 3–5 дней.
                <svg
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent/70 sm:-bottom-2"
                  viewBox="0 0 300 10"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 7C56 3 166 2.4 297 5.6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              className="hero-rise mt-6 max-w-[35rem] text-[15.5px] leading-[1.68] text-muted sm:text-[17px]"
              style={{ animationDelay: '160ms' }}
            >
              Меня зовут Александр. Создаю сайты и лендинги для компаний в нишах ремонта квартир и
              изготовления мебели и кухонь на заказ. AI-подход ускоряет рутину: вы получаете готовый
              сайт за 3–5 дней, а не через полтора месяца.
            </p>

            <div
              className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: '240ms' }}
            >
              <a href="#contact" className="btn btn-primary group w-full sm:w-auto">
                Обсудить проект
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a href="#work" className="btn btn-outline group w-full sm:w-auto">
                Смотреть работы
                <ArrowDown
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <div
            className="hero-rise min-w-0 lg:pl-2"
            style={{ animationDelay: '220ms' }}
          >
            <KitchenCalculator />
          </div>
        </div>

        <dl
          className="hero-rise mt-12 grid grid-cols-1 gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-3 lg:mt-16"
          style={{ animationDelay: '340ms' }}
        >
          {FACTS.map((fact) => (
            <div key={fact.unit} className="bg-canvas/85 px-4 py-4 sm:px-5 sm:py-5">
              <dt className="flex items-baseline gap-2">
                <span className="text-[1.55rem] font-semibold leading-none tracking-[-0.04em] text-ink sm:text-[1.7rem]">
                  {fact.value}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-dark">
                  {fact.unit}
                </span>
              </dt>
              <dd className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.13em] text-muted">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
