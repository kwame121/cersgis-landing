'use client';

import Image from 'next/image';

import { StaggerContainer, StaggerItem } from '@/components/motion/stagger';

export function PartnerLogos() {
  const partners = [
    { name: 'SERVIR', src: '/media/partner-servir.png', width: 300, height: 66 },
    { name: 'Environmental Protection Agency, Ghana', src: '/media/partner-epa-ghana.png', width: 600, height: 600 },
    { name: 'University of Ghana', src: '/idQSq9xWsm_logos%201.png', width: 72, height: 87 },
    { name: 'UNDP', src: '/b16276b73d96212dcd25fa8037318566%201.png', width: 111, height: 170 },
    { name: 'World Bank', src: '/1bb1cff0139eec6b2313ee6a93887373%201.png', width: 220, height: 165 },
    { name: 'GIZ', src: '/pngegg%201.png', width: 272, height: 153 },
  ];

  return (
    <StaggerContainer className="flex flex-wrap items-center justify-center gap-x-9 gap-y-8 py-12 md:gap-x-16 lg:gap-x-20">
      {partners.map((partner) => (
        <StaggerItem key={partner.name} className="relative h-16 w-28 md:h-20 md:w-36">
          <Image
            src={partner.src}
            alt={partner.name}
            width={partner.width}
            height={partner.height}
            className="h-full w-full object-contain"
          />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}