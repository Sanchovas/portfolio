const TONES = {
  default: 'border-line bg-canvas text-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent-dark',
  paper: 'border-line bg-paper text-muted',
  dark: 'border-white/15 bg-white/[0.04] text-white/60',
  'dark-accent': 'border-accent-fixed/40 bg-accent-fixed/10 text-accent-fixed',
};

export default function Tag({ as: Component = 'span', tone = 'default', className = '', children }) {
  return (
    <Component className={`tag mono-label ${TONES[tone]} ${className}`.trim()}>
      {children}
    </Component>
  );
}
