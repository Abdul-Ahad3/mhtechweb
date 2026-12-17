import Link from "next/link";
import Container from "@/components/ui/Container";
import Logo from "@/components/layout/Logo";
import { COMPANY_CONTACT } from "@/lib/company";
import { CONTACT_LINK, NAV_LINKS, SITE } from "@/lib/constants";

export default function Footer() {
  const { email, phone, addressDe, addressPk, linkedin } = COMPANY_CONTACT;

  return (
    <footer className="surface-dark bg-navy text-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1.25fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo onDark className="h-9" />
              <p className="font-heading text-xl font-bold">{SITE.name}</p>
            </div>
            <p className="mt-4 max-w-sm text-dark-muted">{SITE.description}</p>
            <p className="mt-4 max-w-sm">
              <a href={linkedin} target="_blank">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn | MHTechFusion
              </a>
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-dark-muted">
              Navigation
            </h2>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-light-blue">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-dark-muted">
              Get in touch
            </h2>
            <address className="mt-4 space-y-3 not-italic text-dark-muted">
              <p>
                <a
                  href={`mailto:${email}`}
                  className="inline-block break-all py-1 hover:text-light-blue"
                >
                  {email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-block py-1 hover:text-light-blue"
                >
                  {phone}
                </a>
              </p>
              <p className="whitespace-pre-line">{addressDe}</p>
              <p className="whitespace-pre-line">{addressPk}</p>
            </address>
            <Link
              href={CONTACT_LINK.href}
              className="mt-4 inline-block font-medium hover:text-light-blue"
            >
              Contact us
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-dark-border pt-6 text-sm text-dark-muted">
          © {SITE.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}