import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ContentPage } from '@/components/layout/content-page';
import { LegacyProse } from '@/components/legacy/legacy-prose';
import {
  formatDisplayDate,
  getProjectBySlug,
  getProjects,
  recordSlug,
} from '@/lib/legacy/load';
import { curatedPlatformUrl } from '@/lib/legacy/link-curation';
import { legacyMediaUrl } from '@/lib/legacy/media';
import { metaDescription, pageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getProjects().map((row) => ({
    slug: recordSlug(row.id, row.fields.title),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const row = getProjectBySlug(slug);
  if (!row) {
    return pageMetadata({ title: 'Projects', path: '/projects' });
  }
  const image = legacyMediaUrl(row.fields.image);
  return pageMetadata({
    title: row.fields.title,
    description: metaDescription(row.fields.project_description),
    path: `/projects/${slug}`,
    images: image ? [{ url: image, alt: row.fields.title }] : undefined,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const row = getProjectBySlug(slug);
  if (!row) {
    notFound();
  }

  const image = legacyMediaUrl(row.fields.image);
  const period = formatDisplayDate(row.fields.project_date ?? row.fields.system_date);
  const ext = curatedPlatformUrl(row.fields.application_link);

  const path = `/projects/${slug}`;

  return (
    <ContentPage
      title={row.fields.title}
      parents={[{ label: 'Projects', href: '/projects' }]}
      currentPath={path}
    >
      {period ? <p className="mt-4 text-sm text-neutral-500">{period}</p> : null}
      <dl className="mt-4 grid gap-2 text-sm text-neutral-600 md:grid-cols-2 md:gap-x-8">
        <div>
          <dt className="font-medium text-neutral-900">Client</dt>
          <dd>{row.fields.client || '—'}</dd>
        </div>
        <div>
          <dt className="font-medium text-neutral-900">Developer</dt>
          <dd>{row.fields.application_developer || '—'}</dd>
        </div>
      </dl>
      {ext ? (
        <p className="mt-6">
          <a
            href={ext}
            rel="noopener noreferrer"
            target="_blank"
            className="outline-link"
          >
            Visit application
          </a>
        </p>
      ) : null}
      {image ? (
        <div className="relative mt-10 aspect-[16/9] w-full max-w-4xl overflow-hidden bg-neutral-100">
          <Image
            src={image}
            alt={row.fields.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      ) : null}
      <LegacyProse html={row.fields.project_description} />
    </ContentPage>
  );
}