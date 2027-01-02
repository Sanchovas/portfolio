import { useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useApp } from '../lib/app-context';
import CalculatorModal from './CalculatorModal';

const LAYOUTS = {
  linear: { pricePerMeter: 44000, min: 2, max: 6 },
  corner: { pricePerMeter: 48000, min: 2.6, max: 6.5 },
  u: { pricePerMeter: 52000, min: 3.6, max: 7.5 },
};

const FACADES = [
  { id: 'ldsp', multiplier: 1 },
  { id: 'mdf', multiplier: 1.22 },
  { id: 'veneer', multiplier: 1.4 },
];

const HEIGHTS = [
  { id: 'standard', multiplier: 1 },
  { id: 'ceiling', multiplier: 1.25 },
];

const ADDONS = [
  { id: 'quartz', pricePerMeter: 18000 },
  { id: 'lighting', pricePerMeter: 6000 },
];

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

// Верхний ряд шкафов на всех схемах занимает y 46–80. Иконка мойки — это чаша (22)
// плюс смеситель, который поднимается на 5 выше неё, поэтому верх чаши смещён вниз
// на высоту смесителя: вся иконка ровно по центру глубины столешницы.
const SINK_Y = 54.5;

function Burners({ cx, cy }) {
  return (
    <g fill="none" stroke="var(--plan-ink)" strokeWidth="1">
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
    <g fill="none" stroke="var(--plan-ink)" strokeWidth="1">
      <rect x={x} y={y} width={width} height={height} rx="1.6" fill="var(--plan-surface)" />
      <circle cx={x + width / 2} cy={y + height / 2} r="1.5" fill="var(--plan-ink)" stroke="none" />
      <path
        d={`M${x + width / 2} ${y + 2} V${y - 5} H${x + width / 2 + 7} V${y - 1}`}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

const dimensionLabel = 'font-mono text-[21px] min-[480px]:text-[14px]';

function DimensionH({ x1, x2, y, label }) {
  return (
    <g fill="none" stroke="var(--plan-accent)" strokeWidth="1">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} />
      <text
        x={(x1 + x2) / 2}
        y={y}
        dy="0.9em"
        textAnchor="middle"
        fill="var(--plan-dim)"
        stroke="none"
        className={dimensionLabel}
        fontWeight="600"
        letterSpacing="0.05em"
      >
        {label}
      </text>
    </g>
  );
}

function DimensionV({ x, y1, y2, label }) {
  const mid = (y1 + y2) / 2;
  return (
    <g fill="none" stroke="var(--plan-accent)" strokeWidth="1">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 4} y1={y1} x2={x + 4} y2={y1} />
      <line x1={x - 4} y1={y2} x2={x + 4} y2={y2} />
      {label ? (
        <text
          x={x}
          y={mid}
          dy="0.9em"
          textAnchor="middle"
          transform={`rotate(-90 ${x} ${mid})`}
          fill="var(--plan-dim)"
          stroke="none"
          className={dimensionLabel}
          fontWeight="600"
          letterSpacing="0.05em"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function KitchenPlan({ layoutId, length, label, cornerLabels, perimeterLabel }) {
  const layout = LAYOUTS[layoutId];
  const t = Math.min(1, Math.max(0, (length - layout.min) / (layout.max - layout.min)));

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
              stroke="var(--plan-ink)"
              strokeWidth="3.5"
            />
            <rect
              x={innerStart}
              y="46"
              width={span}
              height="34"
              fill="var(--plan-paper)"
              stroke="var(--plan-ink)"
              strokeWidth="1.2"
            />
            {dividers.map((fraction) => (
              <line
                key={fraction}
                x1={innerStart + span * fraction}
                y1="46"
                x2={innerStart + span * fraction}
                y2="80"
                stroke="var(--plan-ink)"
                strokeWidth="1"
              />
            ))}
            {/* Холодильник / пенал */}
            <path
              d={`M${innerStart + 5} 51 L${fridgeEnd - 5} 75 M${innerStart + 5} 75 L${fridgeEnd - 5} 51`}
              fill="none"
              stroke="var(--plan-muted)"
              strokeWidth="1"
            />
            <Sink x={sinkCenter - 14} y={SINK_Y} />
            <rect
              x={hobCenter - 16}
              y="51"
              width="32"
              height="24"
              rx="1.5"
              fill="none"
              stroke="var(--plan-ink)"
              strokeWidth="1"
            />
            <Burners cx={hobCenter} cy={63} />
            {/* Линия столешницы */}
            <line
              x1={innerStart}
              y1="80"
              x2={innerEnd}
              y2="80"
              stroke="var(--plan-accent)"
              strokeWidth="1.8"
            />
            <DimensionH x1={innerStart} x2={innerEnd} y={124} label={label} />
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
        // 0,36 и 0,52 — границы секции мойки, 0,44 — её середина.
        const topDividers = [0.2, 0.36, 0.52, 0.7, 0.86];
        const legHeight = legBottom - 80;
        // Единственная линия стыка в правом крыле: варочная панель занимает
        // нижнюю секцию целиком и центрируется по ней.
        const sideDividers = [0.22];
        const hobY = 80 + legHeight * ((sideDividers[0] + 1) / 2);

        return (
          <>
            <path
              d={`M 52 42 H ${topEnd + 10} V 150`}
              fill="none"
              stroke="var(--plan-ink)"
              strokeWidth="3.5"
            />
            <path
              d={`M 64 46 H ${topEnd} V ${legBottom} H ${topRunEnd} V 80 H 64 Z`}
              fill="var(--plan-paper)"
              stroke="var(--plan-ink)"
              strokeWidth="1.2"
            />
            {topDividers.map((fraction) => (
              <line
                key={fraction}
                x1={64 + span * fraction}
                y1="46"
                x2={64 + span * fraction}
                y2="80"
                stroke="var(--plan-ink)"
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
                stroke="var(--plan-ink)"
                strokeWidth="1"
              />
            ))}
            <path
              d={`M 69 51 L ${fridgeEnd - 5} 75 M 69 75 L ${fridgeEnd - 5} 51`}
              fill="none"
              stroke="var(--plan-muted)"
              strokeWidth="1"
            />
            <Sink x={sinkCenter - 14} y={SINK_Y} />
            <rect
              x={topEnd - 28}
              y={hobY - 10}
              width="22"
              height="20"
              rx="1.5"
              fill="none"
              stroke="var(--plan-ink)"
              strokeWidth="1"
            />
            <Burners cx={topEnd - 17} cy={hobY} />
            <path
              d={`M 64 80 H ${topRunEnd} V ${legBottom}`}
              fill="none"
              stroke="var(--plan-accent)"
              strokeWidth="1.8"
            />
            <DimensionH
              x1={64}
              x2={topRunEnd}
              y={legBottom - 16}
              label={cornerLabels.bottom}
            />
            <DimensionV x={topEnd + 24} y1={46} y2={legBottom} label={cornerLabels.side} />
          </>
        );
      })()}

      {layoutId === 'u' && (() => {
        const sideBottom = 118 + t * 22;
        const wingHeight = sideBottom - 80;
        // Длинная центральная стена: по две секции слева и справа от мойки,
        // секция мойки по центру и границы угловых модулей.
        const topDividers = [96, 147, 198, 242, 293, 344];
        const sinkCenter = (198 + 242) / 2;
        // Левое крыло: варочная панель в центральной секции крыла.
        const leftDividers = [0.18, 0.82];
        const hobY = 80 + wingHeight * 0.5;
        // Правое крыло: высокий пенал под встроенный холодильник или духовой шкаф.
        const pantry = { x: 349, y: 85, width: 28, height: sideBottom - 90 };
        const pantryCross = `M${pantry.x + 4} ${pantry.y + 4} L${pantry.x + pantry.width - 4} ${
          pantry.y + pantry.height - 4
        } M${pantry.x + 4} ${pantry.y + pantry.height - 4} L${pantry.x + pantry.width - 4} ${
          pantry.y + 4
        }`;

        return (
          <>
            <path
              d="M 48 150 V 42 H 392 V 150"
              fill="none"
              stroke="var(--plan-ink)"
              strokeWidth="3.5"
            />
            <path
              d={`M 58 46 H 382 V ${sideBottom} H 344 V 80 H 96 V ${sideBottom} H 58 Z`}
              fill="var(--plan-paper)"
              stroke="var(--plan-ink)"
              strokeWidth="1.2"
            />
            {topDividers.map((x) => (
              <line
                key={x}
                x1={x}
                y1="46"
                x2={x}
                y2="80"
                stroke="var(--plan-ink)"
                strokeWidth="1"
              />
            ))}
            {leftDividers.map((fraction) => (
              <line
                key={fraction}
                x1="58"
                y1={80 + wingHeight * fraction}
                x2="96"
                y2={80 + wingHeight * fraction}
                stroke="var(--plan-ink)"
                strokeWidth="1"
              />
            ))}
            {/* Пенал под встроенный холодильник / духовой шкаф */}
            <rect
              x={pantry.x}
              y={pantry.y}
              width={pantry.width}
              height={pantry.height}
              fill="none"
              stroke="var(--plan-ink)"
              strokeWidth="1"
            />
            <path d={pantryCross} fill="none" stroke="var(--plan-muted)" strokeWidth="1" />
            {/* Мойка и варочная панель */}
            <Sink x={sinkCenter - 14} y={SINK_Y} width={28} height={22} />
            <rect
              x="66"
              y={hobY - 10}
              width="22"
              height="20"
              rx="1.5"
              fill="none"
              stroke="var(--plan-ink)"
              strokeWidth="1"
            />
            <Burners cx={77} cy={hobY} />
            <path
              d={`M 96 ${sideBottom} V 80 H 344 V ${sideBottom}`}
              fill="none"
              stroke="var(--plan-accent)"
              strokeWidth="1.8"
            />
            <DimensionH x1={58} x2={382} y={146} label={perimeterLabel} />
          </>
        );
      })()}
    </svg>
  );
}

export default function KitchenCalculator() {
  const { t, lang, ready } = useApp();
  const [layoutId, setLayoutId] = useState('linear');
  const [length, setLength] = useState(3.2);
  const [heightId, setHeightId] = useState('standard');
  const [facadeId, setFacadeId] = useState('mdf');
  const [addons, setAddons] = useState({ quartz: true, lighting: false });
  const [modalOpen, setModalOpen] = useState(false);
  const ctaRef = useRef(null);

  const c = t.calc;
  const numberFormatter = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ru-RU');
  const formatLength = (value) => {
    const fixed = value.toFixed(1);
    return lang === 'en' ? fixed : fixed.replace('.', ',');
  };
  const lengthLabel = `${formatLength(length)} ${c.meters}`;
  const sliderLabel = layoutId === 'corner' ? c.totalLengthLabel : c.lengthLabel;

  const layout = LAYOUTS[layoutId];
  const height = HEIGHTS.find((item) => item.id === heightId) ?? HEIGHTS[0];
  const facade = FACADES.find((item) => item.id === facadeId) ?? FACADES[0];

  const addonPrices = ADDONS.reduce((prices, addon) => {
    prices[addon.id] = Math.round(length * addon.pricePerMeter);
    return prices;
  }, {});
  const addonTotal = ADDONS.reduce(
    (total, addon) => (addons[addon.id] ? total + addonPrices[addon.id] : total),
    0,
  );
  const price =
    Math.round(
      (length * layout.pricePerMeter * height.multiplier * facade.multiplier + addonTotal) / 1000,
    ) * 1000;
  const fillPercent = ((length - layout.min) / (layout.max - layout.min)) * 100;

  // Угловая кухня: общая длина делится на нижнюю (~65%) и правую (~35%) стены.
  const cornerBottomLength = Math.round(length * 0.65 * 10) / 10;
  const cornerSideLength = Math.round((length - cornerBottomLength) * 10) / 10;
  const cornerLabels = {
    bottom: `${formatLength(cornerBottomLength)} ${c.meters}`,
    side: `${formatLength(cornerSideLength)} ${c.meters}`,
  };
  const perimeterLabel = c.perimeter(lengthLabel);
  const selectedAddons =
    ADDONS.filter((addon) => addons[addon.id])
      .map((addon) => c.addons[addon.id])
      .join(', ') || c.modal.params.addonsNone;
  const estimate = [
    `• ${c.modal.params.layout}: ${c.layouts[layoutId]}`,
    `• ${c.modal.params.length}: ${lengthLabel}`,
    `• ${c.modal.params.height}: ${c.heights[heightId]}`,
    `• ${c.modal.params.facade}: ${c.facades[facadeId]}`,
    `• ${c.modal.params.addons}: ${selectedAddons}`,
    `• ${c.modal.params.price}: ${numberFormatter.format(price)} ₽`,
  ].join('\n');

  const closeModal = () => {
    setModalOpen(false);
    window.requestAnimationFrame(() => ctaRef.current?.focus());
  };

  const selectLayout = (nextId) => {
    const next = LAYOUTS[nextId];
    setLayoutId(nextId);
    setLength((current) => Math.min(next.max, Math.max(next.min, current)));
  };

  const toggleAddon = (id) => {
    setAddons((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <div>
      <div className="border border-line-strong border-t-2 border-t-accent bg-paper">
        <div className="px-4 pt-3.5 sm:px-5">
          <p className="mono-label text-accent-dark">{c.demoLabel}</p>
          <h2 className="mt-1 text-h3 text-ink">{c.cardTitle}</h2>
          <p className="mt-1 text-small text-muted">{c.note}</p>
        </div>

        <div className="p-4 sm:px-5">
          {/* Форма кухни */}
          <div
            role="group"
            aria-label={c.formAria}
            className="grid grid-cols-3 gap-1.5 rounded-[2px] border border-line-interactive bg-canvas p-1"
          >
            {Object.keys(LAYOUTS).map((id) => {
              const active = id === layoutId;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  disabled={!ready}
                  onClick={() => selectLayout(id)}
                  className={`flex h-9 items-center justify-center gap-1.5 rounded-[1px] px-1 text-caption font-medium leading-none transition-colors duration-250 ease-interactive xl:text-small ${
                    active
                      ? 'bg-ink text-canvas'
                      : 'text-muted hover:bg-paper hover:text-ink'
                  }`}
                >
                  <LayoutGlyph type={id} />
                  {c.layouts[id]}
                </button>
              );
            })}
          </div>

          {/* Чертеж */}
          <div className="plan-canvas relative mt-3 h-[132px] overflow-hidden rounded-[2px] bg-drafting">
            <div className="pointer-events-none absolute inset-x-3 top-2.5 z-10 flex justify-between gap-2 text-muted">
              <span className="mono-label">{c.planLabel}</span>
              <span className="mono-label">{c.scale}</span>
            </div>
            <KitchenPlan
              layoutId={layoutId}
              length={length}
              label={lengthLabel}
              cornerLabels={cornerLabels}
              perimeterLabel={perimeterLabel}
            />
            <span className="sr-only">
              {c.planSr(c.layouts[layoutId].toLowerCase(), lengthLabel)}
            </span>
          </div>

          {/* Длина */}
          <div className="mt-3">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="kitchen-length" className="text-small font-medium text-ink">
                {sliderLabel}
              </label>
              <span className="font-mono text-small font-semibold tabular-nums tracking-[0.02em] text-accent-dark">
                {lengthLabel}
              </span>
            </div>
            <input
              id="kitchen-length"
              type="range"
              min={layout.min}
              max={layout.max}
              step="0.1"
              value={length}
              disabled={!ready}
              onChange={(event) => setLength(Number.parseFloat(event.target.value))}
              className="range-input mt-1.5"
              style={{ '--fill': `${fillPercent}%` }}
              aria-valuetext={`${formatLength(length)} ${c.ariaLength}`}
            />
            <div
              className="mono-label mt-0.5 flex justify-between text-muted"
              aria-hidden="true"
            >
              <span>
                {formatLength(layout.min)} {c.meters}
              </span>
              <span>
                {formatLength(layout.max)} {c.meters}
              </span>
            </div>
          </div>

          {/* Высота */}
          <div className="mt-2.5">
            <div className="flex items-center justify-between gap-3">
              <p id="height-label" className="text-small font-medium text-ink">
                {c.heightLabel}
              </p>
              <span className="mono-label text-muted">
                ×{height.multiplier === 1 ? '1.0' : height.multiplier.toFixed(2)}
              </span>
            </div>
            <div
              role="group"
              aria-labelledby="height-label"
              className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-[2px] border border-line-interactive bg-canvas p-1"
            >
              {HEIGHTS.map((item) => {
                const active = heightId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    disabled={!ready}
                    onClick={() => setHeightId(item.id)}
                    className={`h-8 rounded-[1px] px-1 text-caption font-medium leading-none transition-colors duration-250 ease-interactive sm:text-small ${
                      active
                        ? 'bg-ink text-canvas'
                        : 'text-muted hover:bg-paper hover:text-ink'
                    }`}
                  >
                    {c.heights[item.id]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Фасады */}
          <div className="mt-2.5">
            <p id="facade-label" className="text-small font-medium text-ink">
              {c.facadesLabel}
            </p>
            <div
              role="group"
              aria-labelledby="facade-label"
              className="mt-1.5 grid grid-cols-3 gap-1.5"
            >
              {FACADES.map((item) => {
                const active = facadeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    disabled={!ready}
                    onClick={() => setFacadeId(item.id)}
                    className={`h-9 rounded-[1px] border px-1 text-caption font-medium transition-colors duration-250 ease-interactive sm:text-small ${
                      active
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-line-interactive bg-paper text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {c.facades[item.id]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Опции */}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {ADDONS.map((addon) => {
              const active = Boolean(addons[addon.id]);
              return (
                <button
                  key={addon.id}
                  type="button"
                  aria-pressed={active}
                  disabled={!ready}
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex items-center gap-2.5 rounded-[2px] border px-3 py-2.5 text-left transition-colors duration-250 ease-interactive ${
                    active
                      ? 'border-ink/25 bg-canvas'
                      : 'border-line-interactive bg-paper hover:border-ink'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded-[1px] border transition-colors duration-250 ease-interactive ${
                      active
                        ? 'border-accent bg-accent text-on-accent'
                        : 'border-line-interactive bg-paper text-transparent'
                    }`}
                  >
                    <Check size={11} strokeWidth={2.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-small font-medium text-ink">
                      {c.addons[addon.id]}
                    </span>
                    <span className="mono-label mt-1 block text-muted">
                      +{numberFormatter.format(addonPrices[addon.id])} ₽
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Итог */}
          <div className="-mx-4 -mb-4 mt-4 flex flex-wrap items-end justify-between gap-x-3 gap-y-3 border-t border-line bg-canvas p-4 sm:-mx-5 sm:px-5">
            <div>
              <p className="mono-label text-muted">
                {c.total}
              </p>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="mt-1 text-h3 tabular-nums text-ink"
              >
                <span key={price} className="price-pop flex items-baseline gap-1.5">
                  <span className="whitespace-nowrap">{numberFormatter.format(price)}</span>{' '}
                  <span className="text-lead font-medium text-accent-dark">₽</span>
                </span>
              </p>
            </div>

            <button
              ref={ctaRef}
              type="button"
              disabled={!ready}
              onClick={() => setModalOpen(true)}
              aria-haspopup="dialog"
              className="btn btn-outline w-full px-4 min-[480px]:w-auto"
            >
              {c.cta}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="btn-icon-up-right"
              />
            </button>
          </div>
        </div>
      </div>

      {modalOpen ? (
        <CalculatorModal key={lang} estimate={estimate} onClose={closeModal} />
      ) : null}
    </div>
  );
}
