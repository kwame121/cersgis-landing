import { CersgisLogoLink } from '@/components/layout/cersgis-logo-link';

export function FooterContent() {
  return (
    <div className="page-width py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <CersgisLogoLink
            className="mb-4 inline-flex items-center gap-3"
            imageClassName="h-12 w-12 object-cover object-top md:h-14 md:w-14"
            textClassName="text-lg font-semibold text-neutral-900"
          />
          <p className="text-sm leading-relaxed text-neutral-600">
            Center for Remote Sensing and Geographic<br />
            Information Services
          </p>
        </div>
        <div>
          <h4 className="mb-5 text-xl font-semibold">Contact Us</h4>
          <div className="space-y-4 text-sm text-neutral-600">
            <div>
              <p className="mb-1 font-semibold text-neutral-900">Address:</p>
              <p>Annie Jiagge Road, University of Ghana-<br />Legon • Accra</p>
            </div>
            <div>
              <p className="mb-1 font-semibold text-neutral-900">Phone:</p>
              <a className="hover:underline" href="tel:+233303974211">+233 30 397 4211</a>
            </div>
            <div>
              <p className="mb-1 font-semibold text-neutral-900">Email:</p>
              <a className="hover:underline" href="mailto:cersgis@ug.edu.gh">cersgis@ug.edu.gh</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
