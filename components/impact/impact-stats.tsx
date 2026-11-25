'use client';

import { CountUpStatRow } from '@/components/motion/count-up-stat';

export function ImpactStats() {
  const stats = [
    { value: '20+', label: 'Years of Service' },
    { value: '1000+', label: 'Stakeholders Trained' },
    { value: '50', label: 'Projects Completed' },
    { value: '50,000', label: 'Square Kilometers Mapped' },
  ];

  return (
    <div>
      {stats.map((stat) => (
        <CountUpStatRow key={stat.label} value={stat.value} label={stat.label} />
      ))}
    </div>
  );
}