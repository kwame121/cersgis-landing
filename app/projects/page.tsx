import Image from 'next/image';
import Link from 'next/link';

import { ContentPage } from '@/components/layout/content-page';
import { formatDisplayDate, getProjects, recordSlug } from '@/lib/legacy/load';
import { curatedPlatformUrl } from '@/lib/legacy/link-curation';
import { legacyMediaUrl } from '@/lib/legacy/media';

export const metadata = {
  title: 'Projects | CERSGIS',
  description: 'Project catalog from CERSGIS.',
};

export default function ProjectsIndexPage() {
  const projects = getProjects();

  return (
    <ContentPage title="Projects">
      <ul className="grid gap-12 md:grid-cols-2">
        {projects.map((row) => {
          const slug = recordSlug(row.id, row.fields.title);
          const image = legacyMediaUrl(row.fields.image);
          const period = formatDisplayDate(row.fields.project_date ?? row.fields.system_date);
          const ext = curatedPlatformUrl(row.fields.application_link);

          return (
            <li key={row.id} className="flex flex-col border-t border-neutral-200 pt-8">
              {image ? (
                <Link href={`/projects/${slug}`} className="relative mb-6 aspect-[16/10] overflow-hidden bg-neutral-100">
                  <Image src={image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </Link>
              ) : null}
              {period ? <p className="text-xs text-neutral-500">{period}</p> : null}
              <h2 className="mt-2 text-xl font-semibold md:text-2xl">
                <Link href={`/projects/${slug}`} className="hover:underline">
                  {row.fields.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-neutral-600">{row.fields.client}</p>
              <p className="mt-4 line-clamp-4 text-sm text-neutral-700">{row.fields.project_description}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <Link href={`/projects/${slug}`} className="underline underline-offset-2">
                  Details
                </Link>
                {ext ? (
                  <a href={ext} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2">
                    Live application
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </ContentPage>
  );
}