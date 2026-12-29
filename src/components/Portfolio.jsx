import { ArrowUpRight } from 'lucide-react';
import formaDesktop from '../assets/portfolio/forma-desktop.webp';
import formaDetail from '../assets/portfolio/forma-detail.webp';
import formaMobile from '../assets/portfolio/forma-mobile.webp';
import karkasAdmin from '../assets/portfolio/karkas-admin.webp';
import karkasCatalog from '../assets/portfolio/karkas-catalog.webp';
import karkasConfigurator from '../assets/portfolio/karkas-configurator.webp';
import karkasHome from '../assets/portfolio/karkas-home.webp';
import karkasMobile from '../assets/portfolio/karkas-mobile.webp';
import konturDesktop from '../assets/portfolio/kontur-desktop.webp';
import konturDetail from '../assets/portfolio/kontur-detail.webp';
import konturMobile from '../assets/portfolio/kontur-mobile.webp';
import {
  FORMA_KUHNI_CODE_URL,
  FORMA_KUHNI_DEMO_URL,
  KARKAS_MEBEL_ADMIN_URL,
  KARKAS_MEBEL_DEMO_URL,
  KONTUR_REMONT_CODE_URL,
  KONTUR_REMONT_DEMO_URL,
} from '../lib/constants';
import { useApp } from '../lib/app-context';
import { GithubIcon } from './icons';
import Reveal from './Reveal';
import SectionHeader from './ui/SectionHeader';
import styles from './Portfolio.module.css';

const projects = [
  {
    id: 'kontur',
    layout: 'panoramic',
    demoUrl: KONTUR_REMONT_DEMO_URL,
    codeUrl: KONTUR_REMONT_CODE_URL,
    desktop: { src: konturDesktop, width: 1440, height: 900 },
    mobile: { src: konturMobile, width: 390, height: 875 },
    detail: { src: konturDetail, width: 578, height: 480 },
  },
  {
    id: 'forma',
    layout: 'split',
    demoUrl: FORMA_KUHNI_DEMO_URL,
    codeUrl: FORMA_KUHNI_CODE_URL,
    desktop: { src: formaDesktop, width: 1440, height: 900 },
    mobile: { src: formaMobile, width: 390, height: 875 },
    detail: { src: formaDetail, width: 572, height: 480 },
  },
];

const karkasPreviews = [
  { id: 'catalog', src: karkasCatalog, width: 896, height: 600 },
  { id: 'configurator', src: karkasConfigurator, width: 896, height: 600 },
  { id: 'admin', src: karkasAdmin, width: 896, height: 600 },
];

function ProjectImage({ image, alt, caption, className }) {
  return (
    <figure className={className}>
      <img
        {...image}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full border border-line"
      />
      <figcaption className="mono-label mt-2 text-muted">{caption}</figcaption>
    </figure>
  );
}

function KarkasProject({ work }) {
  const copy = work.projects.karkas;

  return (
    <Reveal
      as="article"
      aria-labelledby="work-karkas-title"
      className="min-w-0 border border-line border-t-2 border-t-accent bg-paper p-card-sm sm:p-card"
    >
      <div className={styles.karkasIntro}>
        <div>
          <p className="mono-label flex items-center gap-2 text-accent-dark">
            <span aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
            {work.demoLabel}
          </p>
          <h3 id="work-karkas-title" className={`${styles.karkasTitle} mt-3 text-ink`}>
            {copy.name} <span className="whitespace-nowrap text-accent-dark">2.0</span>
          </h3>
        </div>
        <div>
          <p className="max-w-[52ch] text-lead text-muted">{copy.description}</p>
          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            <a className="btn btn-primary gap-2 px-4" href={KARKAS_MEBEL_DEMO_URL} target="_blank" rel="noopener noreferrer">
              {work.liveDemo}<span className="sr-only"> — {copy.name} 2.0</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-outline gap-2 px-4" href={KARKAS_MEBEL_ADMIN_URL} target="_blank" rel="noopener noreferrer">
              {copy.adminLink}<span className="sr-only"> — {copy.name} 2.0</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-4 max-w-[60ch] text-small text-muted">{copy.demoNote}</p>
        </div>
      </div>

      <div className={`${styles.karkasShowcase} mt-7 border border-line bg-sand sm:mt-9`}>
        <ProjectImage
          image={{ src: karkasHome, width: 1320, height: 825 }}
          alt={copy.homeAlt}
          caption={work.desktop}
        />
        <ProjectImage
          image={{ src: karkasMobile, width: 390, height: 844 }}
          alt={copy.mobileAlt}
          caption={work.mobile}
          className={styles.karkasMobile}
        />
      </div>

      <ul className={`${styles.karkasFeatures} mt-7 sm:mt-9`} role="list">
        {karkasPreviews.map(({ id, ...image }) => {
          const feature = copy.features[id];
          return (
            <li key={id} className="min-w-0 border-t border-line pt-4">
              <h4 className="font-semibold text-ink">{feature.title}</h4>
              <p className="mt-1 text-small text-muted">{feature.benefit}</p>
              <img {...image} alt={feature.alt} loading="lazy" decoding="async" className="mt-4 block h-auto w-full border border-line" />
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}

function Project({ project, work }) {
  const copy = work.projects[project.id];
  const titleId = `work-${project.id}-title`;

  return (
    <Reveal
      as="article"
      aria-labelledby={titleId}
      className={`${styles.project} ${styles[project.layout]} border-t border-line-strong pt-6 sm:pt-8`}
    >
      <div className={styles.heading}>
        <p className="mono-label flex items-center gap-2 text-accent-dark">
          <span aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
          {work.demoLabel}
        </p>
        <h3 id={titleId} className="mt-3 text-h2 text-ink">
          {copy.name} <span className="text-accent">//</span> {copy.field}
        </h3>
      </div>

      <ProjectImage image={project.desktop} alt={copy.desktopAlt} caption={work.desktop} className={styles.desktop} />

      <div className={styles.summary}>
        <p className="max-w-[46ch] text-lead text-muted">{copy.description}</p>
        <ul className="mt-6 border-y border-line" role="list">
          {copy.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 border-b border-line py-2.5 text-small text-ink last:border-b-0">
              <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
          <a className="btn btn-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            {work.liveDemo}<span className="sr-only"> — {copy.name} {copy.field}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="btn btn-outline" href={project.codeUrl} target="_blank" rel="noopener noreferrer">
            <GithubIcon className="size-4" aria-hidden="true" />
            GitHub<span className="sr-only"> — {copy.name} {copy.field}</span>
          </a>
        </div>
      </div>

      <ProjectImage image={project.detail} alt={copy.detailAlt} caption={copy.detailCaption} className={styles.detail} />
      <ProjectImage image={project.mobile} alt={copy.mobileAlt} caption={work.mobile} className={styles.mobile} />
    </Reveal>
  );
}

export default function Portfolio() {
  const { t } = useApp();
  const work = t.work;

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="bg-canvas py-section">
      <div className="wrap">
        <Reveal>
          <SectionHeader index="01" label={work.label} title={work.title} titleId="work-title" description={work.intro} titleClassName="text-balance" />
        </Reveal>
        <div className="mt-stack space-y-section">
          <KarkasProject work={work} />
          {projects.map((project) => <Project key={project.id} project={project} work={work} />)}
        </div>
      </div>
    </section>
  );
}
