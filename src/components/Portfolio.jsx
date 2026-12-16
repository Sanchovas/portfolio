import { ArrowUpRight, Plus } from 'lucide-react';
import { GITHUB_HANDLE, GITHUB_URL, TELEGRAM_URL } from '../lib/constants';
import { GithubIcon } from './icons';
import Reveal from './Reveal';
import SectionLabel from './SectionLabel';

const TILE_XS = Array.from({ length: 14 }, (_, index) => 238 + index * 10);

function BrowserFrame({ url, children }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-sand transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]">
      <div className="flex h-8 shrink-0 items-center gap-2 border-b border-ink/10 bg-[#F8F6F2] px-3.5">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        <span className="mx-auto flex h-4 max-w-[72%] items-center gap-1.5 rounded-full border border-ink/10 bg-white/80 px-3 font-mono text-[8px] leading-none tracking-[0.08em] text-ink/50">
          <span className="h-1 w-1 rounded-full bg-accent/80" aria-hidden="true" />
          {url}
        </span>
        <span className="w-7" aria-hidden="true" />
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function KitchenMockup() {
  return (
    <BrowserFrame url="kuhni.studio">
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect width="400" height="250" fill="#EFE9E0" />

        {/* Левая колонка макета */}
        <text
          x="24"
          y="38"
          className="font-mono"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="1.2"
          fill="#9E4E2B"
        >
          КУХНИ НА ЗАКАЗ
        </text>
        <text x="24" y="76" fontSize="20" fontWeight="600" letterSpacing="-0.8" fill="#1C1B1A">
          Кухня, собранная
        </text>
        <text x="24" y="101" fontSize="20" fontWeight="600" letterSpacing="-0.8" fill="#1C1B1A">
          под ваш интерьер.
        </text>
        <text x="24" y="124" fontSize="9" fill="#67615B">
          Проектируем, производим и
        </text>
        <text x="24" y="137" fontSize="9" fill="#67615B">
          устанавливаем кухни под ключ.
        </text>

        <rect x="24" y="153" width="98" height="25" rx="1.5" fill="#C86D44" />
        <text x="34" y="169" fontSize="8.2" fontWeight="600" fill="#1C1B1A">
          Рассчитать кухню
        </text>
        <path
          d="M106 165.5h6m-2.2-2.2 2.2 2.2-2.2 2.2"
          fill="none"
          stroke="#1C1B1A"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="134" y="169" fontSize="8" fontWeight="500" fill="#1C1B1A">
          Смотреть работы
        </text>
        <line x1="134" y1="172.5" x2="196" y2="172.5" stroke="#1C1B1A" strokeWidth="0.7" opacity="0.5" />

        <line x1="24" y1="196" x2="196" y2="196" stroke="#D5CEC4" strokeWidth="0.8" />
        <text
          x="24"
          y="211"
          className="font-mono"
          fontSize="6.2"
          letterSpacing="0.9"
          fill="#8B837A"
        >
          01 — 03 / РЕАЛИЗОВАННЫЕ ПРОЕКТЫ
        </text>

        {/* Правая колонка: чертёж кухни */}
        <rect x="208" y="30" width="172" height="190" rx="2" fill="#E6DDD1" />

        {/* Светильник */}
        <line x1="352" y1="34" x2="352" y2="47" stroke="#1C1B1A" strokeWidth="0.9" />
        <path
          d="M342 59 Q352 44 362 59 Z"
          fill="#C86D44"
          stroke="#1C1B1A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <circle cx="352" cy="61.5" r="2.2" fill="#F7E3BE" stroke="#1C1B1A" strokeWidth="0.8" />

        {/* Верхние шкафы */}
        <rect x="228" y="64" width="62" height="42" fill="#FCFAF7" stroke="#1C1B1A" strokeWidth="1.1" />
        <line x1="259" y1="64" x2="259" y2="106" stroke="#1C1B1A" strokeWidth="0.8" />
        <line x1="255" y1="95" x2="255" y2="101" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="263" y1="95" x2="263" y2="101" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />

        <rect x="290" y="64" width="36" height="42" fill="#FCFAF7" stroke="#1C1B1A" strokeWidth="1.1" />
        <line x1="322" y1="95" x2="322" y2="101" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />

        {/* Открытая полка с декором */}
        <line x1="332" y1="86" x2="370" y2="86" stroke="#1C1B1A" strokeWidth="1.6" />
        <path
          d="M342 86 V74 Q346 69 350 74 V86 Z"
          fill="#C86D44"
          stroke="#1C1B1A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M346 69 Q343 64 345 60 M346 69 Q349 65 348 62"
          fill="none"
          stroke="#1C1B1A"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <rect x="356" y="78" width="12" height="4" rx="2" fill="#1C1B1A" />
        <rect x="357" y="82" width="10" height="4" rx="2" fill="#F6F1EA" stroke="#1C1B1A" strokeWidth="0.7" />

        {/* Фартук */}
        <rect x="228" y="106" width="142" height="32" fill="#E1D5C7" />
        {TILE_XS.map((x) => (
          <line key={x} x1={x} y1="106" x2={x} y2="138" stroke="#D2C4B4" strokeWidth="0.7" />
        ))}
        <line x1="228" y1="122" x2="370" y2="122" stroke="#D2C4B4" strokeWidth="0.7" />

        {/* Столешница и нижние шкафы */}
        <rect x="220" y="138" width="152" height="5" fill="#1C1B1A" />
        <rect x="224" y="143" width="145" height="59" fill="#FCFAF7" stroke="#1C1B1A" strokeWidth="1.1" />
        <line x1="272" y1="143" x2="272" y2="202" stroke="#1C1B1A" strokeWidth="0.8" />
        <line x1="316" y1="143" x2="316" y2="202" stroke="#1C1B1A" strokeWidth="0.8" />
        <line x1="348" y1="143" x2="348" y2="202" stroke="#1C1B1A" strokeWidth="0.8" />
        <line x1="316" y1="166" x2="348" y2="166" stroke="#1C1B1A" strokeWidth="0.8" />
        <line x1="316" y1="184" x2="348" y2="184" stroke="#1C1B1A" strokeWidth="0.8" />

        <line x1="252" y1="151" x2="262" y2="151" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="296" y1="151" x2="306" y2="151" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="327" y1="156" x2="337" y2="156" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="327" y1="174" x2="337" y2="174" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="327" y1="191" x2="337" y2="191" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="355" y1="151" x2="363" y2="151" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />

        <rect x="224" y="202" width="145" height="4" fill="#3A3530" />

        {/* Мойка */}
        <rect x="240" y="136" width="26" height="2.6" rx="1" fill="#D9D2C8" stroke="#1C1B1A" strokeWidth="0.7" />
        <path
          d="M253 138 V126 Q253 121 259 121 V126.5"
          fill="none"
          stroke="#1C1B1A"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Варочная панель и кастрюля */}
        <rect x="298" y="136.5" width="34" height="3" rx="0.5" fill="#1C1B1A" />
        <rect
          x="306"
          y="128"
          width="16"
          height="8.5"
          rx="1.5"
          fill="#C86D44"
          stroke="#1C1B1A"
          strokeWidth="0.9"
        />
        <line x1="304" y1="128" x2="324" y2="128" stroke="#1C1B1A" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="314" cy="125.6" r="1.4" fill="#1C1B1A" />
        <path
          d="M311 120 Q308.5 115.5 311 111 M317 120 Q314.5 115.5 317 111"
          fill="none"
          stroke="#1C1B1A"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.45"
        />

        <line x1="214" y1="206" x2="376" y2="206" stroke="#1C1B1A" strokeWidth="1.3" />
      </svg>
    </BrowserFrame>
  );
}

function RenovationMockup() {
  return (
    <BrowserFrame url="remont.pod-klyuch">
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect width="400" height="250" fill="#E9E7E1" />

        {/* Левая колонка макета */}
        <text
          x="24"
          y="38"
          className="font-mono"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="1.2"
          fill="#9E4E2B"
        >
          РЕМОНТ ПОД КЛЮЧ
        </text>
        <text x="24" y="76" fontSize="20" fontWeight="600" letterSpacing="-0.8" fill="#1C1B1A">
          Ремонт без нервов
        </text>
        <text x="24" y="101" fontSize="20" fontWeight="600" letterSpacing="-0.8" fill="#1C1B1A">
          и смет-сюрпризов.
        </text>
        <text x="24" y="124" fontSize="9" fill="#67615B">
          От идеи до новоселья: смета,
        </text>
        <text x="24" y="137" fontSize="9" fill="#67615B">
          дизайн, работы и контроль.
        </text>

        <rect x="24" y="153" width="102" height="25" rx="1.5" fill="#1C1B1A" />
        <text x="34" y="169" fontSize="8.2" fontWeight="600" fill="#F9F8F6">
          Обсудить ремонт
        </text>
        <path
          d="M108 165.5h6m-2.2-2.2 2.2 2.2-2.2 2.2"
          fill="none"
          stroke="#C86D44"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="138" y="169" fontSize="8" fontWeight="500" fill="#1C1B1A">
          Смотреть проекты
        </text>
        <line x1="138" y1="172.5" x2="196" y2="172.5" stroke="#1C1B1A" strokeWidth="0.7" opacity="0.5" />

        <line x1="24" y1="196" x2="196" y2="196" stroke="#CFCBC3" strokeWidth="0.8" />
        <text
          x="24"
          y="211"
          className="font-mono"
          fontSize="6.2"
          letterSpacing="0.9"
          fill="#7F7A72"
        >
          01 — 04 / ЭТАПЫ РЕМОНТА
        </text>

        {/* Правая колонка: план квартиры */}
        <rect x="208" y="30" width="172" height="190" rx="2" fill="#DAD8D1" />

        {/* Компас */}
        <text x="358" y="42" className="font-mono" fontSize="6" fontWeight="600" fill="#1C1B1A">
          N
        </text>
        <path
          d="M365 45V36m-2 2.5 2-2.5 2 2.5"
          fill="none"
          stroke="#C86D44"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Наружные и внутренние стены */}
        <rect x="226" y="50" width="138" height="138" fill="#F8F7F4" stroke="#1C1B1A" strokeWidth="2.4" />

        <line x1="310" y1="52" x2="310" y2="106" stroke="#1C1B1A" strokeWidth="2" />
        <line x1="310" y1="120" x2="310" y2="158" stroke="#1C1B1A" strokeWidth="2" />
        <line x1="310" y1="172" x2="310" y2="186" stroke="#1C1B1A" strokeWidth="2" />

        <line x1="228" y1="136" x2="256" y2="136" stroke="#1C1B1A" strokeWidth="2" />
        <line x1="270" y1="136" x2="310" y2="136" stroke="#1C1B1A" strokeWidth="2" />

        <line x1="310" y1="134" x2="362" y2="134" stroke="#1C1B1A" strokeWidth="2" />

        {/* Дверные проёмы */}
        <line x1="310" y1="106" x2="324" y2="106" stroke="#C86D44" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M324 106 A14 14 0 0 1 310 120"
          fill="none"
          stroke="#C86D44"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <line x1="256" y1="136" x2="256" y2="150" stroke="#C86D44" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M270 136 A14 14 0 0 1 256 150"
          fill="none"
          stroke="#C86D44"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <line x1="310" y1="172" x2="324" y2="172" stroke="#C86D44" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M324 172 A14 14 0 0 0 310 158"
          fill="none"
          stroke="#C86D44"
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Гостиная */}
        <rect
          x="236"
          y="80"
          width="52"
          height="38"
          rx="1"
          fill="none"
          stroke="#C9C4BB"
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
        <rect x="239" y="56" width="46" height="18" rx="2" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="1" />
        <line x1="241" y1="62" x2="283" y2="62" stroke="#1C1B1A" strokeWidth="0.7" />
        <line x1="254" y1="56" x2="254" y2="62" stroke="#1C1B1A" strokeWidth="0.7" />
        <line x1="270" y1="56" x2="270" y2="62" stroke="#1C1B1A" strokeWidth="0.7" />
        <circle cx="264" cy="96" r="8.5" fill="#F8F7F4" stroke="#1C1B1A" strokeWidth="1" />
        <rect x="260" y="93.5" width="8" height="5" rx="0.5" fill="#E3DFD6" stroke="#1C1B1A" strokeWidth="0.6" />
        <circle cx="269.5" cy="98.5" r="1.4" fill="#C86D44" />

        {/* Кухня-столовая */}
        <path
          d="M232 140 H248 V174 H304 V186 H232 Z"
          fill="#EFEAE3"
          stroke="#1C1B1A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <rect x="236" y="148" width="8" height="14" rx="1" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="0.7" />
        <circle cx="262" cy="177.5" r="1.9" fill="none" stroke="#1C1B1A" strokeWidth="0.8" />
        <circle cx="262" cy="182.5" r="1.9" fill="none" stroke="#1C1B1A" strokeWidth="0.8" />
        <circle cx="270" cy="177.5" r="1.9" fill="none" stroke="#1C1B1A" strokeWidth="0.8" />
        <circle cx="270" cy="182.5" r="1.9" fill="none" stroke="#1C1B1A" strokeWidth="0.8" />
        <rect x="281.5" y="141.5" width="9" height="4.5" rx="1.5" fill="#E6E2DA" stroke="#1C1B1A" strokeWidth="0.8" />
        <circle cx="286" cy="155.5" r="9" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="1" />
        <rect x="281.5" y="165" width="9" height="4.5" rx="1.5" fill="#E6E2DA" stroke="#1C1B1A" strokeWidth="0.8" />

        {/* Спальня */}
        <rect x="326" y="58" width="29" height="44" rx="2" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="1" />
        <rect x="329" y="61" width="23" height="9" rx="1.2" fill="#EAE6DE" stroke="#1C1B1A" strokeWidth="0.7" />
        <line x1="340.5" y1="61" x2="340.5" y2="70" stroke="#1C1B1A" strokeWidth="0.6" />
        <line x1="326" y1="75" x2="355" y2="75" stroke="#1C1B1A" strokeWidth="0.7" />
        <line x1="345" y1="75" x2="345" y2="102" stroke="#1C1B1A" strokeWidth="0.6" />
        <rect x="314.5" y="58" width="7" height="7" rx="0.8" fill="#EFEAE3" stroke="#1C1B1A" strokeWidth="0.8" />
        <circle cx="318" cy="61.5" r="1.6" fill="#C86D44" />
        <rect x="314.5" y="98" width="8.5" height="28" fill="#EFEAE3" stroke="#1C1B1A" strokeWidth="0.8" />
        <line x1="318.75" y1="98" x2="318.75" y2="126" stroke="#1C1B1A" strokeWidth="0.6" />

        {/* Санузел */}
        <rect x="315" y="138" width="38" height="17" rx="3" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="1" />
        <rect
          x="317.5"
          y="140.5"
          width="33"
          height="12"
          rx="2"
          fill="#F1EFEA"
          stroke="#CFCAC2"
          strokeWidth="0.7"
        />
        <circle cx="321" cy="146.5" r="1.2" fill="#1C1B1A" />
        <rect x="315" y="160" width="9" height="14" rx="3" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="0.9" />
        <circle cx="319.5" cy="165" r="2" fill="none" stroke="#1C1B1A" strokeWidth="0.7" />
        <rect x="337" y="162" width="16" height="12" rx="1.5" fill="#FFFFFF" stroke="#1C1B1A" strokeWidth="0.9" />
        <circle cx="345" cy="168" r="4" fill="none" stroke="#1C1B1A" strokeWidth="0.7" />
        <line x1="345" y1="164" x2="345" y2="162" stroke="#1C1B1A" strokeWidth="0.9" strokeLinecap="round" />

        {/* Размерные линии */}
        <g fill="none" stroke="#C86D44" strokeWidth="1">
          <line x1="226" y1="202" x2="364" y2="202" />
          <line x1="226" y1="198" x2="226" y2="206" />
          <line x1="364" y1="198" x2="364" y2="206" />
          <line x1="375" y1="50" x2="375" y2="188" />
          <line x1="371" y1="50" x2="379" y2="50" />
          <line x1="371" y1="188" x2="379" y2="188" />
        </g>
        <text
          x="295"
          y="213"
          textAnchor="middle"
          className="font-mono"
          fontSize="6.6"
          fontWeight="600"
          letterSpacing="0.6"
          fill="#9E4E2B"
        >
          8 400 ММ
        </text>
        <text
          x="387"
          y="119"
          textAnchor="middle"
          transform="rotate(-90 387 119)"
          className="font-mono"
          fontSize="6.2"
          fontWeight="600"
          letterSpacing="0.6"
          fill="#9E4E2B"
        >
          6 200 ММ
        </text>
      </svg>
    </BrowserFrame>
  );
}

function ProjectCard({ index, title, description, tags, status, url, children }) {
  return (
    <article className="lift group flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-paper">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
        {children}
        <span className="absolute bottom-3 left-3 z-10 bg-ink px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
          Landing / {index}
        </span>
        <span className="absolute bottom-3 right-3 z-10 border border-ink/10 bg-paper/90 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
          Concept
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <ul className="flex flex-wrap gap-1.5" aria-label={`Теги проекта «${title}»`}>
          {tags.map((tag, tagIndex) => (
            <li
              key={tag}
              className={`border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] ${
                tagIndex === 0
                  ? 'border-accent/30 bg-[#FBF2ED] text-accent-dark'
                  : 'border-line bg-canvas text-muted'
              }`}
            >
              {tag}
            </li>
          ))}
        </ul>

        <h3 className="mt-4 text-[1.65rem] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
          {title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">{description}</p>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {status}
            </span>
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="shrink-0 text-ink transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function YourProjectCard() {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-ink bg-ink text-canvas transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-[5px] hover:border-accent/70 hover:shadow-[0_28px_55px_-34px_rgba(28,27,26,0.55)]">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-white/10 bg-drafting-dark bg-ink md:aspect-[16/7] lg:aspect-[4/3]">
        <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
          Slot / 03
        </span>
        <span className="absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
          Свободно
        </span>

        <div className="relative grid h-[48%] w-[46%] place-items-center border border-dashed border-white/25 transition-colors duration-500 group-hover:border-accent">
          <span className="absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-accent" aria-hidden="true" />
          <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-accent" aria-hidden="true" />
          <span className="absolute left-2.5 top-2 font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
            03
          </span>
          <span className="absolute bottom-2 right-2.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
            A—01
          </span>
          <Plus
            size={38}
            strokeWidth={1.1}
            aria-hidden="true"
            className="text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-90"
          />
        </div>

        <span className="absolute bottom-3 left-4 font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">
          Ремонт · Мебель · Ваша ниша
        </span>
        <span className="absolute bottom-3 right-4 font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">
          01 / 01
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <ul className="flex flex-wrap gap-1.5" aria-label="Теги проекта">
          <li className="border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] text-accent">
            Ваш проект
          </li>
          {['Лендинг', 'AI + ручная сборка'].map((tag) => (
            <li
              key={tag}
              className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] text-white/60"
            >
              {tag}
            </li>
          ))}
        </ul>

        <h3 className="mt-4 text-[1.65rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
          Место для вашего проекта
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.65] text-white/60">
          Сделаю сайт под вашу компанию, нишу и задачу. Покажу прототип до старта работ — правки
          внесём до запуска.
        </p>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors duration-300 hover:text-white"
            >
              Обсудить проект
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
              Свободный слот
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <section id="work" className="border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal>
          <SectionLabel index="02">Работы</SectionLabel>
          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 className="max-w-[44rem] text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink lg:col-span-8">
              Лендинги для ремонта
              <br className="hidden sm:block" /> и мебели.
            </h2>
            <p className="text-[15px] leading-[1.65] text-muted lg:col-span-4 lg:pb-1.5">
              Сейчас в работе два нишевых лендинга — показываю их на этапе концепта. Третья карточка
              свободна, и её можете занять вы.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          <Reveal>
            <ProjectCard
              index="01"
              title="Кухни на заказ"
              description="Лендинг для производителя кухонь: портфолио, расчёт стоимости и заявка в Telegram."
              tags={['Кухни на заказ', 'Лендинг', 'Калькулятор', 'Telegram']}
              status="В разработке · скоро запуск"
            >
              <KitchenMockup />
            </ProjectCard>
          </Reveal>

          <Reveal delay={90}>
            <ProjectCard
              index="02"
              title="Ремонт под ключ"
              description="Лендинг для строительной компании: этапы работ, смета и квиз на бесплатный замер."
              tags={['Ремонт под ключ', 'Лендинг', 'Квиз', 'Telegram']}
              status="В разработке · скоро запуск"
            >
              <RenovationMockup />
            </ProjectCard>
          </Reveal>

          <Reveal delay={180} className="md:col-span-2 lg:col-span-1">
            <YourProjectCard />
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-muted">
            Больше кода, экспериментов и проектов — в моём GitHub.
          </p>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:text-accent-dark sm:self-auto"
          >
            <GithubIcon size={17} />
            github.com/{GITHUB_HANDLE}
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
