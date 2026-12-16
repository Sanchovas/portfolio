import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { TELEGRAM_URL } from '../lib/constants';

const LAYOUTS = {
  linear: { label: 'Линейная', pricePerMeter: 44000, min: 2, max: 6 },
  corner: { label: 'Угловая', pricePerMeter: 48000, min: 2.6, max: 6.5 },
  u: { label: 'П-образная', pricePerMeter: 52000, min: 3.6, max: 7.5 },
};

const FACADES = [
  { id: 'ldsp', label: 'ЛДСП', multiplier: 1 },
  { id: 'mdf', label: 'МДФ + эмаль', multiplier: 1.22 },
  { id: 'veneer', label: 'Шпон', multiplier: 1.4 },
];

const ADDONS = [
  { id: 'quartz', label: 'Кварцевая столешница', price: 24000 },
  { id: 'lighting', label: 'Подсветка и фурнитура', price: 17000 },
];

const numberFormatter = new Intl.NumberFormat('ru-RU');

const formatLength = (value) => value.toFixed(1).replace('.', ',');

function LayoutGlyph({ type }) {
  if (type === 'linear') {
    return (
      <svg viewBox="0 0 16 15" className="hidden h-3.5 w-3.5 shrink-0 sm:block" fill="none" aria-hidden="true">
        <path d="M1.5 2.5h13" stroke="currentColor" strokeWidth="1.6" />
        <rect x="3.5" y="4.5" width="9" height="4" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  if (type === 'corner') {
    return (
      <svg viewBox="0 0 16 15" className="hidden h-3.5 w-3.5 shrink-0 sm:block" fill="none" aria-hidden="true">
        <path d="M1.5 2.5h13v10.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4 4.5h7.5v8.5H9V7.2H4V4.5Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 16 15" className="hidden h-3.5 w-3.5 shrink-0 sm:block" fill="none" aria-hidden="true">
      <path d="M1.5 13V2.5h13V13" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 4.5h8V13h-2.4V7.2H6.4V13H4V4.5Z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Burners({ cx, cy }) {
  return (
    <g fill="none" stroke="#1C1B1A" strokeWidth="1">
      {[-5.5, 5.5].map((dx) =>
        [-5.5, 5.5].map((dy) => (
          <circle key={`${dx}-${dy}`} cx={cx + dx} cy={cy + dy} r="3.1" />
        )),
      )}
    </g>
  );
}

function Sink({ x, y, width = 28, height = 22 }) {
  return (
    <g fill="none" stroke="#1C1B1A" strokeWidth="1">
      <rect x={x} y={y} width={width} height={height} rx="1.6" fill="#EDE8E1" />
      <circle cx={x + width / 2} cy={y + height / 2} r="1.5" fill="#1C1B1A" stroke="none" />
      <path
        d={`M${x + width / 2} ${y + 2} V${y - 5} H${x + width / 2 + 7} V${y - 1}`}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function DimensionH({ x1, x2, y, label, labelY }) {
  return (
    <g fill="none" stroke="#C86D44" strokeWidth="1">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} />
      <text
        x={(x1 + x2) / 2}
        y={labelY}
        textAnchor="middle"
        fill="#9E4E2B"
        stroke="none"
        className="font-mono"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.06em"
      >
        {label}
      </text>
    </g>
  );
}

function DimensionV({ x, y1, y2 }) {
  return (
    <g fill="none" stroke="#C86D44" strokeWidth="1">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 4} y1={y1} x2={x + 4} y2={y1} />
      <line x1={x - 4} y1={y2} x2={x + 4} y2={y2} />
    </g>
  );
}

function KitchenPlan({ layoutId, length }) {
  const layout = LAYOUTS[layoutId];
  const t = Math.min(1, Math.max(0, (length - layout.min) / (layout.max - layout.min)));
  const label = `${formatLength(length)} м`;

  return (
    <svg
      viewBox="0 0 440 168"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Стены */}
      {layoutId === 'linear' && (() => {
        const width = 186 + t * 172;
        const start = 220 - width / 2;
        const end = 220 + width / 2;
        const innerStart = start;
        const innerEnd = end;
        const span = innerEnd - innerStart;
        const fridgeEnd = innerStart + span * 0.22;
        const sinkCenter = innerStart + span * 0.36;
        const hobCenter = innerStart + span * 0.76;
        const dividers = [0.22, 0.48, 0.64, 0.88];

        return (
          <>
            <path
              d={`M${start - 22} 42 H${end + 22}`}
              fill="none"
              stroke="#1C1B1A"
              strokeWidth="3.5"
            />
            <rect
              x={innerStart}
              y="46"
              width={span}
              height="34"
              fill="#FBF9F6"
              stroke="#1C1B1A"
              strokeWidth="1.2"
            />
            {dividers.map((fraction) => (
              <line
                key={fraction}
                x1={innerStart + span * fraction}
                y1="46"
                x2={innerStart + span * fraction}
                y2="80"
                stroke="#1C1B1A"
                strokeWidth="1"
              />
            ))}
            {/* Холодильник / пенал */}
            <path
              d={`M${innerStart + 5} 51 L${fridgeEnd - 5} 75 M${innerStart + 5} 75 L${fridgeEnd - 5} 51`}
              fill="none"
              stroke="#9B958D"
              strokeWidth="1"
            />
            <Sink x={sinkCenter - 14} y={52} />
            <rect
              x={hobCenter - 16}
              y="51"
              width="32"
              height="24"
              rx="1.5"
              fill="none"
              stroke="#1C1B1A"
              strokeWidth="1"
            />
            <Burners cx={hobCenter} cy={63} />
            {/* Линия столешницы */}
            <line
              x1={innerStart}
              y1="80"
              x2={innerEnd}
              y2="80"
              stroke="#C86D44"
              strokeWidth="1.8"
            />
            <DimensionH x1={innerStart} x2={innerEnd} y={124} label={label} labelY={139} />
          </>
        );
      })()}

      {layoutId === 'corner' && (() => {
        const topEnd = 336 + t * 40;
        const legBottom = 112 + t * 30;
        const topRunEnd = topEnd - 34;
        const span = topRunEnd - 64;
        const fridgeEnd = 64 + span * 0.2;
        const sinkCenter = 64 + span * 0.44;
        const topDividers = [0.2, 0.47, 0.69, 0.86];
        const legHeight = legBottom - 80;
        const sideDividers = [0.34, 0.67];

        return (
          <>
            <path
              d={`M 52 42 H ${topEnd + 10} V 150`}
              fill="none"
              stroke="#1C1B1A"
              strokeWidth="3.5"
            />
            <path
              d={`M 64 46 H ${topEnd} V ${legBottom} H ${topRunEnd} V 80 H 64 Z`}
              fill="#FBF9F6"
              stroke="#1C1B1A"
              strokeWidth="1.2"
            />
            {topDividers.map((fraction) => (
              <line
                key={fraction}
                x1={64 + span * fraction}
                y1="46"
                x2={64 + span * fraction}
                y2="80"
                stroke="#1C1B1A"
                strokeWidth="1"
              />
            ))}
            {sideDividers.map((fraction) => (
              <line
                key={fraction}
                x1={topRunEnd}
                y1={80 + legHeight * fraction}
                x2={topEnd}
                y2={80 + legHeight * fraction}
                stroke="#1C1B1A"
                strokeWidth="1"
              />
            ))}
            <path
              d={`M 69 51 L ${fridgeEnd - 5} 75 M 69 75 L ${fridgeEnd - 5} 51`}
              fill="none"
              stroke="#9B958D"
              strokeWidth="1"
            />
            <Sink x={sinkCenter - 14} y={52} />
            <rect
              x={topEnd - 28}
              y={80 + legHeight * 0.5 - 15}
              width="22"
              height="30"
              rx="1.5"
              fill="none"
              stroke="#1C1B1A"
              strokeWidth="1"
            />
            <Burners cx={topEnd - 17} cy={80 + legHeight * 0.5} />
            <path
              d={`M 64 80 H ${topRunEnd} V ${legBottom}`}
              fill="none"
              stroke="#C86D44"
              strokeWidth="1.8"
            />
            <DimensionH x1={64} x2={topRunEnd} y={legBottom - 16} label={label} labelY={legBottom - 4} />
            <DimensionV x={topEnd + 24} y1={46} y2={legBottom} />
          </>
        );
      })()}

      {layoutId === 'u' && (() => {
        const sideBottom = 118 + t * 22;
        const leftHobY = 80 + (sideBottom - 80) * 0.5;
        const rightDividers = [0.33, 0.66];

        return (
          <>
            <path
              d="M 48 150 V 42 H 392 V 150"
              fill="none"
              stroke="#1C1B1A"
              strokeWidth="3.5"
            />
            <path
              d={`M 58 46 H 382 V ${sideBottom} H 344 V 80 H 96 V ${sideBottom} H 58 Z`}
              fill="#FBF9F6"
              stroke="#1C1B1A"
              strokeWidth="1.2"
            />
            {/* Остров */}
            <rect
              x="170"
              y={sideBottom - 30}
              width="100"
              height="18"
              fill="#FFFFFF"
              stroke="#1C1B1A"
              strokeWidth="1"
            />
            <line
              x1="215"
              y1={sideBottom - 30}
              x2="215"
              y2={sideBottom - 12}
              stroke="#CFCAC2"
              strokeWidth="1"
            />
            <line
              x1="240"
              y1={sideBottom - 30}
              x2="240"
              y2={sideBottom - 12}
              stroke="#CFCAC2"
              strokeWidth="1"
            />
            {/* Мойка и варочная панель */}
            <Sink x={206} y={52} width={28} height={22} />
            <rect
              x="66"
              y={leftHobY - 16}
              width="22"
              height="32"
              rx="1.5"
              fill="none"
              stroke="#1C1B1A"
              strokeWidth="1"
            />
            <Burners cx={77} cy={leftHobY} />
            {rightDividers.map((fraction) => (
              <line
                key={fraction}
                x1="344"
                y1={80 + (sideBottom - 80) * fraction}
                x2="382"
                y2={80 + (sideBottom - 80) * fraction}
                stroke="#1C1B1A"
                strokeWidth="1"
              />
            ))}
            <path
              d={`M 96 ${sideBottom} V 80 H 344 V ${sideBottom}`}
              fill="none"
              stroke="#C86D44"
              strokeWidth="1.8"
            />
            <DimensionH x1={58} x2={382} y={150} label={label} labelY={163} />
          </>
        );
      })()}
    </svg>
  );
}

export default function KitchenCalculator() {
  const [layoutId, setLayoutId] = useState('linear');
  const [length, setLength] = useState(3.2);
  const [facadeId, setFacadeId] = useState('mdf');
  const [addons, setAddons] = useState({ quartz: true, lighting: false });

  const layout = LAYOUTS[layoutId];
  const facade = FACADES.find((item) => item.id === facadeId) ?? FACADES[0];
  const addonTotal = ADDONS.reduce(
    (total, addon) => (addons[addon.id] ? total + addon.price : total),
    0,
  );
  const price =
    Math.round((length * layout.pricePerMeter * facade.multiplier + addonTotal) / 1000) * 1000;
  const fillPercent = ((length - layout.min) / (layout.max - layout.min)) * 100;

  const selectLayout = (nextId) => {
    const next = LAYOUTS[nextId];
    setLayoutId(nextId);
    setLength((current) => Math.min(next.max, Math.max(next.min, current)));
  };

  const toggleAddon = (id) => {
    setAddons((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -right-2.5 -top-2.5 hidden h-28 w-28 border-r border-t border-accent/70 sm:block"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-2.5 -left-2.5 hidden h-16 w-16 border-b border-l border-line-strong sm:block"
      />

      <div className="relative overflow-hidden rounded-[3px] border border-line bg-paper shadow-[0_36px_70px_-44px_rgba(28,27,26,0.35)]">
        {/* Технический заголовок карточки */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas/70 px-4 py-3 sm:px-6">
          <span className="flex min-w-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
            <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            <span className="truncate">DRAW. 01 / Кухня на заказ</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink sm:text-[10px]">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Live-расчёт
          </span>
        </div>

        <div className="p-4 sm:p-6">
          {/* Форма кухни */}
          <div
            role="group"
            aria-label="Форма кухни"
            className="grid grid-cols-3 gap-1.5 rounded-[2px] border border-line bg-canvas p-1"
          >
            {Object.entries(LAYOUTS).map(([id, item]) => {
              const active = id === layoutId;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectLayout(id)}
                  className={`flex h-9 items-center justify-center gap-1.5 rounded-[1px] px-1 text-[11px] font-medium leading-none transition-all duration-300 sm:text-xs ${
                    active
                      ? 'bg-ink text-white shadow-[0_4px_10px_-6px_rgba(28,27,26,0.6)]'
                      : 'text-muted hover:bg-paper hover:text-ink'
                  }`}
                >
                  <LayoutGlyph type={id} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Чертеж */}
          <div className="relative mt-3.5 h-[156px] overflow-hidden rounded-[2px] border border-line bg-[#F6F4F0] bg-drafting sm:aspect-[440/168] sm:h-auto">
            <span className="pointer-events-none absolute left-3 top-2.5 z-10 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              План · вид сверху
            </span>
            <span className="pointer-events-none absolute right-3 top-2.5 z-10 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-light">
              М 1:20
            </span>
            <KitchenPlan layoutId={layoutId} length={length} />
            <span className="sr-only">
              Схема кухни: {layout.label.toLowerCase()}, длина {formatLength(length)} метра
            </span>
          </div>

          {/* Длина */}
          <div className="mt-4">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="kitchen-length" className="text-[13px] font-medium text-ink">
                Длина гарнитура
              </label>
              <span className="font-mono text-[11px] font-semibold tracking-[0.04em] text-accent-dark">
                {formatLength(length)} м
              </span>
            </div>
            <input
              id="kitchen-length"
              type="range"
              min={layout.min}
              max={layout.max}
              step="0.1"
              value={length}
              onChange={(event) => setLength(Number.parseFloat(event.target.value))}
              className="range-input mt-1.5"
              style={{ '--fill': `${fillPercent}%` }}
              aria-valuetext={`${formatLength(length)} метра`}
            />
            <div
              className="mt-0.5 flex justify-between font-mono text-[9px] text-muted-light"
              aria-hidden="true"
            >
              <span>{formatLength(layout.min)} м</span>
              <span>{formatLength(layout.max)} м</span>
            </div>
          </div>

          {/* Фасады */}
          <div className="mt-3.5">
            <p id="facade-label" className="text-[13px] font-medium text-ink">
              Фасады
            </p>
            <div
              role="group"
              aria-labelledby="facade-label"
              className="mt-2 grid grid-cols-3 gap-1.5"
            >
              {FACADES.map((item) => {
                const active = facadeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFacadeId(item.id)}
                    className={`h-9 rounded-[1px] border px-1 text-[11px] font-medium transition-all duration-300 sm:text-xs ${
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-paper text-muted hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Опции */}
          <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
            {ADDONS.map((addon) => {
              const active = Boolean(addons[addon.id]);
              return (
                <button
                  key={addon.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex items-center gap-2.5 rounded-[2px] border px-3 py-2.5 text-left transition-all duration-300 ${
                    active
                      ? 'border-ink/25 bg-canvas'
                      : 'border-line bg-paper hover:border-line-strong'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded-[1px] border transition-colors duration-300 ${
                      active
                        ? 'border-accent bg-accent text-ink'
                        : 'border-line-strong bg-paper text-transparent'
                    }`}
                  >
                    <Check size={11} strokeWidth={2.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-medium leading-tight text-ink">
                      {addon.label}
                    </span>
                    <span className="mt-1 block font-mono text-[9.5px] leading-none text-muted">
                      +{numberFormatter.format(addon.price)} ₽
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Итог */}
          <div className="mt-5 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                Предварительная стоимость
              </p>
              <p
                key={price}
                aria-live="polite"
                aria-atomic="true"
                className="price-pop mt-1.5 flex items-baseline gap-1.5 tabular-nums"
              >
                <span className="whitespace-nowrap text-[2rem] font-semibold leading-none tracking-[-0.04em] text-ink sm:text-[2.15rem]">
                  {numberFormatter.format(price)}
                </span>
                <span className="text-lg font-medium text-accent-dark">₽</span>
              </p>
            </div>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent group w-full px-5 text-[13px] sm:w-auto"
            >
              Обсудить расчёт
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      <p className="mt-4 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted sm:text-[10px]">
        Демо-калькулятор · пример интерактива для вашего сайта
      </p>
    </div>
  );
}
