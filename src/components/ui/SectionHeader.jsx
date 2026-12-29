import SectionLabel from '../SectionLabel';

export default function SectionHeader({ index, label, title, titleId, description, titleClassName }) {
  return (
    <>
      <SectionLabel index={index}>{label}</SectionLabel>
      <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 id={titleId} className={`text-h2 text-ink lg:col-span-8 ${titleClassName}`}>
          {title}
        </h2>
        <p className="text-body text-muted lg:col-span-4 lg:pb-1.5">{description}</p>
      </div>
    </>
  );
}
