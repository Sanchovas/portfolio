import { ArrowUpRight, Check, CheckCheck, Send, UserRound, X, Zap } from 'lucide-react';
import Reveal from './Reveal';
import SectionLabel from './SectionLabel';

const SPRINT_STEPS = ['Бриф', 'Прототип', 'Дизайн', 'Сборка', 'Запуск'];

function CardHeader({ index, title, icon: Icon }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-dark">
        {index} / {title}
      </span>
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-line bg-canvas text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
    </div>
  );
}

export default function Advantages() {
  return (
    <section id="advantages" className="py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal>
          <SectionLabel index="01">Преимущества</SectionLabel>
          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 className="max-w-[46rem] text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink lg:col-span-8">
              Быстро, напрямую
              <br className="hidden sm:block" /> и с заявками в Telegram.
            </h2>
            <p className="text-[15px] leading-[1.65] text-muted lg:col-span-4 lg:pb-1.5">
              Без бюрократии студий и долгих согласований. Вы общаетесь напрямую с тем, кто делает
              сайт.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          {/* Скорость */}
          <Reveal className="lg:col-span-7">
            <article className="lift group flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-paper p-6 sm:p-8 lg:p-9">
              <CardHeader index="01" title="Скорость" icon={Zap} />

              <h3 className="mt-9 text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                Скорость 3–5 дней
              </h3>
              <p className="mt-3 max-w-[32rem] text-[15px] leading-[1.65] text-muted">
                От брифа до сайта в браузере. AI закрывает рутину, а я отвечаю за структуру, дизайн и
                запуск.
              </p>

              <div className="mt-auto pt-9">
                <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  <span>Спринт / 5 шагов</span>
                  <span className="text-accent-dark">3–5 дней</span>
                </div>
                <ol className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
                  {SPRINT_STEPS.map((step, index) => (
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
                      <span className="mt-1.5 block text-[10px] font-medium leading-tight text-ink sm:text-xs">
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
              <CardHeader index="02" title="Без посредников" icon={UserRound} />

              <h3 className="mt-9 text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                Прямая работа без наценок студий
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                Вы общаетесь со мной, а не с менеджерами. Быстрые решения, честная стоимость и
                никаких «передам в отдел».
              </p>

              <div className="mt-auto pt-9">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3 border border-line bg-canvas px-3.5 py-3">
                    <span className="text-[12px] leading-tight text-muted line-through decoration-accent/70 decoration-[1.5px] sm:text-[13px]">
                      Студия → менеджер → подрядчик
                    </span>
                    <X size={15} aria-hidden="true" className="shrink-0 text-muted-light" />
                  </div>
                  <div className="flex items-center justify-between gap-3 bg-ink px-3.5 py-3 text-white">
                    <span className="text-[12px] font-medium leading-tight sm:text-[13px]">
                      Вы → Александр
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                  0 менеджеров · 0 наценок студий
                </p>
              </div>
            </article>
          </Reveal>

          {/* Заявки в Telegram */}
          <Reveal className="lg:col-span-12" delay={130}>
            <article className="lift group overflow-hidden rounded-[4px] border border-line bg-paper">
              <div className="grid lg:grid-cols-12">
                <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10 xl:p-12">
                  <CardHeader index="03" title="Автоматизация" icon={Send} />

                  <h3 className="mt-9 text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                    Квизы и заявки — сразу в Telegram
                  </h3>
                  <p className="mt-3 max-w-[28rem] text-[15px] leading-[1.65] text-muted">
                    Подключаю квиз, форму или калькулятор. Каждая заявка мгновенно приходит в
                    Telegram с данными клиента — без таблиц, почты и потерянных обращений.
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {[
                      'Квиз с расчётом стоимости',
                      'Мгновенные уведомления в Telegram',
                      'Все данные клиента — в одном сообщении',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center bg-accent text-ink">
                          <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex items-center justify-center overflow-hidden border-t border-line bg-[#F4F1EC] bg-drafting p-5 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
                  <span className="pointer-events-none absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    Telegram / Bot
                  </span>
                  <span className="pointer-events-none absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-light">
                    Live
                  </span>

                  <div className="relative mt-5 w-full max-w-[440px] lg:mt-2">
                    <div className="overflow-hidden rounded-[4px] border border-line bg-paper shadow-[0_24px_50px_-32px_rgba(28,27,26,0.35)]">
                      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-ink">
                          <Send size={14} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold leading-tight text-ink">
                            Заявка с сайта
                          </p>
                          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                            bot · только что
                          </p>
                        </div>
                        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-dark">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          new
                        </span>
                      </div>

                      <div className="p-4 sm:p-5">
                        <div className="max-w-[94%] rounded-[2px] border border-line bg-canvas p-3.5 sm:p-4">
                          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                            Кухня на заказ · квиз
                          </p>
                          <dl className="mt-3 space-y-2 text-[12.5px] leading-snug">
                            <div className="flex items-start justify-between gap-4">
                              <dt className="shrink-0 text-muted">Проект</dt>
                              <dd className="text-right font-medium text-ink">
                                Кухня 3,2 м, МДФ + эмаль
                              </dd>
                            </div>
                            <div className="flex items-start justify-between gap-4">
                              <dt className="shrink-0 text-muted">Опции</dt>
                              <dd className="text-right font-medium text-ink">
                                Кварцевая столешница
                              </dd>
                            </div>
                            <div className="flex items-start justify-between gap-4">
                              <dt className="shrink-0 text-muted">Клиент</dt>
                              <dd className="text-right font-medium text-ink">
                                Анна · заявка № 0142
                              </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-2.5">
                              <dt className="shrink-0 text-muted">Расчёт</dt>
                              <dd className="text-right font-semibold text-accent-dark">
                                196 000 ₽
                              </dd>
                            </div>
                          </dl>
                        </div>

                        <div className="mt-3 flex items-center gap-2 pl-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          <CheckCheck size={13} aria-hidden="true" className="text-accent-dark" />
                          доставлено · 0,8 сек
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      <span>Источник: квиз на сайте</span>
                      <span className="hidden sm:inline">Получатель: ваш Telegram</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
