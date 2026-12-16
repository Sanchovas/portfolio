export default function SectionLabel({ index, children, light = false, className = '' }) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${
        light ? 'text-white/55' : 'text-muted'
      } ${className}`}
    >
      <span className={light ? 'text-accent' : 'text-accent-dark'}>{index}</span>
      <span className={`h-px w-7 ${light ? 'bg-white/25' : 'bg-line-strong'}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
