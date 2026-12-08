import Link from 'next/link';

import { Reveal } from '@/components/motion/reveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/stagger';
import { ProjectCard } from '@/components/projects/project-card';
import {
  formatDisplayDate,
  getLegacyExport,
  getProjects,
  recordSlug,
} from '@/lib/legacy/load';
import { curatedPlatformUrl } from '@/lib/legacy/link-curation';
import { legacyMediaUrl } from '@/lib/legacy/media';

const GMES_PRODUCT_ID = 3;
const GMES_MARQUEE_IMAGE = '/media/project-marquee-gmes.jpg';

const FEATURED_PROJECT_IDS = [33, 35];

const MARQUEE_PROJECT_IMAGES: Record<number, string> = {
  33: '/media/project-marquee-galup.jpg',
  35: '/media/project-marquee-artisanal-mining.jpg',
};

function buildGmesMarqueeCard() {
  const product = getLegacyExport().data.homepage_products.find((row) => row.id === GMES_PRODUCT_ID);
  const href =
    curatedPlatformUrl(product?.fields.product_link) ??
    curatedPlatformUrl('http://gmes.cersgis.org') ??
    'https://gmes.cersgis.org';

  return {
    title: product?.fields.title ?? 'GMES and Africa',
    subtitle: 'GMES & Africa — wetlands and environmental monitoring',
    period: product?.fields.system_date
      ? (formatDisplayDate(product.fields.system_date) ?? 'CERSGIS')
      : 'CERSGIS',
    image: GMES_MARQUEE_IMAGE,
    href,
    external: true,
  };
}

export function Projects() {
  const all = getProjects();
  const featuredProjects = FEATURED_PROJECT_IDS.map((id) => all.find((row) => row.id === id)).filter(
    (row): row is NonNullable<typeof row> => Boolean(row),
  );

  const projectCards = featuredProjects.map((row) => ({
    title: row.fields.title,
    subtitle: row.fields.client,
    period:
      formatDisplayDate(row.fields.project_date ?? row.fields.system_date) ?? 'CERSGIS',
    image: MARQUEE_PROJECT_IMAGES[row.id] ?? legacyMediaUrl(row.fields.image) ?? '/media/galamsey-radar.webp',
    href: `/projects/${recordSlug(row.id, row.fields.title)}`,
    external: false,
  }));

  const projects = [buildGmesMarqueeCard(), ...projectCards];

  return (
    <section id="projects" className="bg-white pt-24 md:pt-32">
      <Reveal className="page-width text-center">
        <h2 className="text-3xl font-medium tracking-tight md:text-5xl">Marquee Projects</h2>
        <p className="mx-auto mt-5 mb-16 max-w-2xl text-base text-neutral-600 md:mb-24 md:text-lg">
        Satellite data, spatial analysis, and operational systems—highlighting work that supports environmental stewardship and national planning in Ghana and West Africa.
        </p>
      </Reveal>
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3">
        {projects.map((project) => (
          <StaggerItem key={project.title}>
            <ProjectCard {...project} />
          </StaggerItem>
        ))}
      </StaggerContainer>

      <Reveal className="page-width mt-8 flex justify-end gap-6" direction="none">
        <Link href="/projects" className="outline-link">
          All projects
        </Link> 
      </Reveal>
    </section>
  );
}