import Reveal from './Reveal';
import SectionLabel from './SectionLabel';

const STACK = ['React', 'Vite', 'Tailwind CSS', 'AI-инструменты', 'Telegram Bot API'];

const STEPS = [
  {
    number: '01',
    title: 'Бриф',
    duration: '15 минут',
    text: 'Созваниваемся или переписываемся в Telegram. Обсуждаем нишу, клиентов, услуги и цель сайта.',
  },
  {
    number: '02',
    title: 'Прототип',
    duration: '1 день',
    text: 'Собираю структуру и первый экран прямо в браузере. Вы видите будущий сайт и вносите правки.',
  },
  {
    number: '03',
    title: 'Сборка',
    duration: '2–3 дня',
    text: 'Довожу дизайн, подключаю квиз, калькулятор и отправку заявок в Telegram. Проверяю мобильные.',
  },
  {
    number: '04',
    title: 'Запуск',
    duration: '1 день',
    text: 'Помогаю подключить домен и хостинг, проверяю скорость и аналитику. Передаю готовый сайт и остаюсь на связи.',
  },
];

export default function AboutProcess() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="03">Обо мне</SectionLabel>
            <h2 className="mt-6 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
              Один человек.
              <br />
              AI-скорость.
              <br />
              <span className="text-accent">Личная ответственность.</span>
            </h2>

            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <div className="relative grid h-16 w-16 shrink-0 place-items-center bg-ink font-mono text-[26px] font-semibold leading-none text-canvas">
                А
                <span className="absolute right-0 top-0 h-2.5 w-2.5 bg-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-semibold tracking-[-0.02em] text-ink">Александр</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Вайбкодер / WEB &amp; AI
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-10" delay={90}>
            <div className="space-y-5 text-[15.5px] leading-[1.72] text-muted sm:text-base">
              <p>
                <span className="font-medium text-ink">Меня зовут Александр. Я вайбкодер:</span> сам
                продумываю структуру, дизайн и запуск, а AI-инструменты использую как ускоритель
                рутины — кода, текстов и прототипов.
              </p>
              <p>
                Работаю с компаниями, которые делают ремонт квартир и изготавливают мебель и кухни на
                заказ. Мне важно понять, как вы продаёте, и собрать сайт вокруг реальных вопросов
                вашего клиента: сроков, цен, материалов и доверия.
              </p>
              <p>
                Без менеджеров и длинных цепочек: вы всегда на связи со мной, видите прогресс в
                браузере и получаете готовый сайт, который легко развивать.
              </p>
            </div>

            <blockquote className="mt-7 border-l-2 border-accent pl-4 text-[17px] font-medium leading-[1.55] tracking-[-0.015em] text-ink sm:pl-5 sm:text-[18px]">
              «Моя задача — не просто „сделать красиво“, а сделать так, чтобы сайт приносил вам
              заявки».
            </blockquote>

            <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Стек и инструменты">
              {STACK.map((item) => (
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
                Процесс / 4 шага
              </p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
                От брифа до запуска
              </h2>
            </div>
            <p className="max-w-[24rem] text-[15px] leading-[1.65] text-muted lg:pb-1 lg:text-right">
              Каждый этап — с понятным результатом. Обычно весь путь занимает 3–5 дней.
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {STEPS.map((step, index) => (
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
                    Шаг {step.number} / 04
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
      </div>
    </section>
  );
}
