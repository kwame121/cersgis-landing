'use client';

import Link from 'next/link';

import { CersgisLogoLink } from '@/components/layout/cersgis-logo-link';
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

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-[100] border-b ${shellClass} ${transition}`}
    >
      <div className="page-width flex min-h-20 items-center justify-between gap-6">
        <CersgisLogoLink priority />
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
        <a
          href="mailto:cersgis@ug.edu.gh"
          className={
            pastHero ? 'outline-link hidden md:inline-flex' : 'outline-link outline-link-light hidden md:inline-flex'
          }
        >
          Contact Us
        </a>
        <details className={`mobile-nav relative md:hidden ${pastHero ? 'text-neutral-900' : 'text-white'}`}>
          <summary
            className={
              pastHero
                ? 'cursor-pointer list-none border border-neutral-300 px-4 py-2 text-sm'
                : 'cursor-pointer list-none border border-white/70 px-4 py-2 text-sm'
            }
          >
            Menu
          </summary>
          <div
            className={
              pastHero
                ? 'absolute right-0 top-full mt-2 flex min-w-44 flex-col gap-4 border border-neutral-200 bg-white p-5 text-sm text-neutral-900 shadow-xl'
                : 'absolute right-0 top-full mt-2 flex min-w-44 flex-col gap-4 bg-[#173525] p-5 text-sm shadow-xl'
            }
          >
            <Link href="/#home">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/blog">News</Link>
            <Link href="/gallery">Gallery</Link>
            {showTeam ? <Link href="/team">Team</Link> : null}
            <a href="mailto:cersgis@ug.edu.gh">Contact Us</a>
          </div>
        </details>
      </div>
    </nav>
  );
}