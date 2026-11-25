import { Reveal } from '@/components/motion/reveal';
import { FooterContent } from '@/components/layout/footer-content';
import { Copyright } from '@/components/layout/copyright';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-neutral-200 bg-white text-neutral-900">
      <Reveal direction="none">
        <FooterContent />
      </Reveal>
      <Copyright />
    </footer>
  );
}