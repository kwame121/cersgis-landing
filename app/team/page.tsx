import Image from 'next/image';

import { ContentPage } from '@/components/layout/content-page';
import { getTeamMembers } from '@/lib/legacy/load';
import { legacyMediaExists, legacyMediaUrl } from '@/lib/legacy/media';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Team',
  description: 'Researchers and staff at the Centre for Remote Sensing and Geographic Information Services.',
  path: '/team',
});

export default function TeamPage() {
  const members = getTeamMembers();

  return (
    <ContentPage title="Team" currentPath="/team">
      {members.length === 0 ? (
        <p className="text-neutral-600">No published team profiles yet.</p>
      ) : (
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => {
            const image =
              member.fields.image && legacyMediaExists(member.fields.image)
                ? legacyMediaUrl(member.fields.image)
                : null;
            return (
              <li key={member.id}>
                {image ? (
                  <div className="relative mb-4 aspect-square overflow-hidden bg-neutral-100">
                    <Image src={image} alt={member.fields.name} fill sizes="33vw" className="object-cover" />
                  </div>
                ) : null}
                <h2 className="text-lg font-semibold">{member.fields.name}</h2>
                {member.fields.designation ? (
                  <p className="mt-1 text-sm text-neutral-600">{member.fields.designation}</p>
                ) : null}
                {member.fields.email ? (
                  <a href={`mailto:${member.fields.email}`} className="mt-2 inline-block text-sm underline">
                    {member.fields.email}
                  </a>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </ContentPage>
  );
}