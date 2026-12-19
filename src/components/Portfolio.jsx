import { ArrowUpRight, Plus } from 'lucide-react';
import { useApp } from '../lib/app-context';
import {
  FORMA_KUHNI_CODE_URL,
  FORMA_KUHNI_DEMO_URL,
  GITHUB_HANDLE,
  GITHUB_URL,
  KONTUR_REMONT_CODE_URL,
  KONTUR_REMONT_DEMO_URL,
  TELEGRAM_URL,
} from '../lib/constants';
import { GithubIcon } from './icons';
import Reveal from './Reveal';
import SectionLabel from './SectionLabel';

const TILE_XS = Array.from({ length: 14 }, (_, index) => 238 + index * 10);
const tagStyle = 'border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em]';
const actionRow = 'mt-3 flex flex-wrap items-center gap-2';
const actionButton = 'btn min-h-10 gap-1.5 px-2 py-2 font-mono text-[10px] uppercase tracking-[0.04em]';
const cardLink = 'after:absolute after:inset-0 after:z-10 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent active:transform-none';

function BrowserFrame({ url, children }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-sand">
      <div className="flex h-[10%] shrink-0 items-center gap-2 border-b border-[#1c1b1a]/10 bg-[#F8F6F2] px-3.5">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1c1b1a]/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#1c1b1a]/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        <span className="mx-auto flex h-4 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1c1b1a]/10 bg-white/80 px-3 font-mono text-[8px] leading-none tracking-[0.08em] text-[#1c1b1a]/50">
          <span className="h-1 w-1 rounded-full bg-accent/80" aria-hidden="true" />
          {url}
        </span>
        <span className="w-7" aria-hidden="true" />
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="h-full origin-[65%_50%] transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.08]">
          {children}
        </div>
      </div>
    </div>
  );
}

function KitchenMockup() {
  const { t, lang } = useApp();
  const m = t.work.mockups.kitchen;
  const titleSize = lang === 'en' ? 17.5 : 20;

  return (
    <BrowserFrame url="forma-kuhni">
      <svg
        viewBox="0 12 400 225"
        className="h-full w-full whitespace-nowrap"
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
          {m.badge}
        </text>
        <text
          x="24"
          y="76"
          fontSize={titleSize}
          fontWeight="600"
          letterSpacing="-0.8"
          fill="#1C1B1A"
        >
          {m.line1}
        </text>
        <text
          x="24"
          y="101"
          fontSize={titleSize}
          fontWeight="600"
          letterSpacing="-0.8"
          fill="#1C1B1A"
        >
          {m.line2}
        </text>
        <text x="24" y="124" fontSize="9" fill="#67615B">
          {m.sub1}
        </text>
        <text x="24" y="137" fontSize="9" fill="#67615B">
          {m.sub2}
        </text>

        <rect x="24" y="153" width="98" height="25" rx="1.5" fill="#C86D44" />
        <text x="30" y="169" fontSize="7.7" fontWeight="600" fill="#1C1B1A">
          {m.cta}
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
          {m.secondary}
        </text>
        <line x1="134" y1="172.5" x2="196" y2="172.5" stroke="#1C1B1A" strokeWidth="0.7" opacity="0.5" />

        <line x1="24" y1="187" x2="196" y2="187" stroke="#D5CEC4" strokeWidth="0.8" />
        <text
          x="24"
          y="201"
          className="font-mono"
          fontSize="6.2"
          letterSpacing="0.9"
          fill="#8B837A"
        >
          {m.caption}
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
  const { t, lang } = useApp();
  const m = t.work.mockups.renovation;
  const titleSize = lang === 'en' ? 15 : 16;

  return (
    <BrowserFrame url={m.url}>
      <svg
        viewBox="0 12 400 225"
        className="h-full w-full whitespace-nowrap"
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
          {m.badge}
        </text>
        {m.lines.map((line, lineIndex) => (
          <text
            key={line}
            x="24"
            y={66 + lineIndex * 18}
            fontSize={titleSize}
            fontWeight="600"
            letterSpacing="-0.6"
            fill="#1C1B1A"
          >
            {line}
          </text>
        ))}
        <text x="24" y="124" fontSize="9" fill="#67615B">
          {m.sub1}
        </text>
        <text x="24" y="137" fontSize="9" fill="#67615B">
          {m.sub2}
        </text>

        <rect x="24" y="153" width="102" height="25" rx="1.5" fill="#1C1B1A" />
        <text x="30" y="169" fontSize="7.7" fontWeight="600" fill="#F9F8F6">
          {m.cta}
        </text>
        <path
          d="M108 165.5h6m-2.2-2.2 2.2 2.2-2.2 2.2"
          fill="none"
          stroke="#C86D44"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="138" y="169" fontSize="7" fontWeight="500" fill="#1C1B1A">
          {m.secondary}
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
          {m.caption}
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
          {m.width}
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
          {m.height}
        </text>
      </svg>
    </BrowserFrame>
  );
}

function ProjectCard({ index, title, description, tags, status, badge = 'Concept', liveUrl, codeUrl, children }) {
  const { t } = useApp();

  return (
    <article className="lift group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-paper">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-line">
        {children}
      </div>
      <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted xl:px-7">
        <span>Landing / {index}</span>
        <span className="text-accent-dark">{badge}</span>
      </div>

      <div className="flex flex-1 flex-col p-5 xl:p-7">
        <ul className="flex flex-wrap gap-1.5" aria-label={t.work.tagsLabel}>
          {tags.map((tag, tagIndex) => (
            <li
              key={tag}
              className={`${tagStyle} ${
                tagIndex === 0
                  ? 'border-accent/30 bg-accent/10 text-accent-dark'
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
          <div className="flex items-center gap-2 border-t border-line pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {status}
          </div>
          {liveUrl || codeUrl ? (
            <div className={actionRow}>
              {liveUrl ? (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.work.liveDemo} — ${title}`}
                  className={`${actionButton} ${cardLink} btn-accent group/btn`}
                >
                  {t.work.liveDemo}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </a>
              ) : null}
              {codeUrl ? (
                <a
                  href={codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionButton} btn-outline relative z-20`}
                >
                  <GithubIcon size={13} />
                  {t.work.githubCode}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function YourProjectCard() {
  const { t } = useApp();
  const slot = t.work.slot;
  const [leadTag, ...restTags] = slot.tags;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-white/15 bg-[#1C1B1A] text-[#F9F8F6] transition-[translate,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-[5px] hover:border-accent/70 hover:shadow-[0_28px_55px_-34px_rgba(0,0,0,0.65)]">
      <div className="relative flex aspect-[16/10] shrink-0 items-center justify-center overflow-hidden border-b border-white/10 bg-[#1C1B1A] bg-drafting-dark">
        <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
          {slot.eyebrow}
        </span>
        <span className="absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
          {slot.free}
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
            className="text-accent transition-transform duration-500 ease-out-expo motion-safe:group-hover:rotate-90"
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45 xl:px-7">
        <span>{slot.niche}</span>
        <span>01 / 01</span>
      </div>

      <div className="flex flex-1 flex-col p-5 xl:p-7">
        <ul className="flex flex-wrap gap-1.5" aria-label={t.work.tagsLabel}>
          <li className={`${tagStyle} border-accent/40 bg-accent/10 text-accent`}>
            {leadTag}
          </li>
          {restTags.map((tag) => (
            <li
              key={tag}
              className={`${tagStyle} border-white/15 bg-white/[0.04] text-white/60`}
            >
              {tag}
            </li>
          ))}
        </ul>

        <h3 className="mt-4 text-[1.65rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
          {slot.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.65] text-white/60">{slot.description}</p>

        <div className="mt-auto pt-6">
          <p className="border-t border-white/10 pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/55">
            {slot.status}
          </p>
          <div className={actionRow}>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${actionButton} ${cardLink} btn-ghost-light group/link`}
            >
              {slot.cta}
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const { t } = useApp();
  const w = t.work;

  return (
    <section id="work" className="border-t border-line pt-20 sm:pt-24 lg:pt-28">
      <div className="wrap">
        <Reveal className="mb-6">
          <SectionLabel index="02">{w.label}</SectionLabel>
          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 className="max-w-[44rem] text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink lg:col-span-8">
              {w.title1}
              <br className="hidden sm:block" /> {w.title2}
            </h2>
            <p className="text-[15px] leading-[1.65] text-muted lg:col-span-4 lg:pb-1.5">{w.intro}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3">
          <Reveal>
            <ProjectCard
              index="01"
              title={w.card1.title}
              description={w.card1.description}
              tags={w.card1.tags}
              status={w.statusDemoLive}
              badge={w.badgeLive}
              liveUrl={FORMA_KUHNI_DEMO_URL}
              codeUrl={FORMA_KUHNI_CODE_URL}
            >
              <KitchenMockup />
            </ProjectCard>
          </Reveal>

          <Reveal delay={90}>
            <ProjectCard
              index="02"
              title={w.card2.title}
              description={w.card2.description}
              tags={w.card2.tags}
              status={w.statusDemoLive}
              badge={w.badgeLive}
              liveUrl={KONTUR_REMONT_DEMO_URL}
              codeUrl={KONTUR_REMONT_CODE_URL}
            >
              <RenovationMockup />
            </ProjectCard>
          </Reveal>

          <Reveal delay={180}>
            <YourProjectCard />
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-col gap-4 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between sm:py-6">
          <p className="text-sm leading-relaxed text-muted">{w.githubText}</p>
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
