'use client';

import Link from 'next/link';

import { CersgisLogoLink } from '@/components/layout/cersgis-logo-link';
import { MobileNav } from '@/components/layout/mobile-nav';
import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const HERO_ID = 'home';

type HomepageNavigationProps = {
  showTeam: boolean;
};

export function HomepageNavigation({ showTeam }: HomepageNavigationProps) {
  const reduceMotion = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(HERO_ID);
    if (!hero) {
      return;
    }

    const update = () => {
      const { bottom } = hero.getBoundingClientRect();
      setPastHero(bottom <= 0);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const shellClass = pastHero
    ? 'border-neutral-200 bg-white text-neutral-900 shadow-sm'
    : 'border-white/45 bg-black/15 text-white shadow-none';

  const transition = reduceMotion ? '' : 'transition-[background-color,border-color,color,box-shadow] duration-300 ease-out';
  const mobileVariant = pastHero ? 'light' : 'on-hero';

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-[100] border-b ${shellClass} ${transition}`}
    >
      <div className="page-width flex min-h-20 items-center justify-between gap-3">
        <CersgisLogoLink priority className="min-w-0 flex-1" />
        <div className="hidden items-center gap-6 text-sm md:flex lg:gap-10">
          <Link href="/#home" className="nav-link">
            Home
          </Link>
          <Link href="/about" className="nav-link">
            About Us
          </Link>
          <Link href="/projects" className="nav-link">
            Projects
          </Link>
          <Link href="/services" className="nav-link">
            Services
          </Link>
          <Link href="/blog" className="nav-link">
            News
          </Link>
          <Link href="/gallery" className="nav-link">
            Gallery
          </Link>
          {showTeam ? (
            <Link href="/team" className="nav-link">
              Team
            </Link>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="mailto:cersgis@ug.edu.gh"
            className={
              pastHero
                ? 'outline-link nav-desktop-only shrink-0'
                : 'outline-link outline-link-light nav-desktop-only shrink-0'
            }
          >
            Contact Us
          </a>
          <MobileNav showTeam={showTeam} variant={mobileVariant} />
        </div>
      </div>
    </nav>
  );
}