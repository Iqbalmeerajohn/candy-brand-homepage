import { Mail, MapPin, Phone } from "lucide-react";

import { ScallopDivider } from "@/components/art/decor";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { BRAND, CONTACT, NAV_LINKS, SOCIALS } from "@/lib/data";

/**
 * Also the Contact target — the brief asks for a Contact nav item but no
 * contact section, so the links resolve here to real `mailto:` and `tel:`
 * destinations rather than dead anchors.
 */
export function Footer() {
  return (
    <footer id="contact" className="relative">
      {/* candy-wrapper edge into the footer */}
      <ScallopDivider className="-mb-px block h-8 w-full text-ink sm:h-12" />

      <div className="bg-ink text-white">
        <Container className="py-14 sm:py-16">
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-10">
            {/* brand */}
            <div className="lg:col-span-2 lg:pr-12">
              <Logo tone="light" />

              <p className="font-display mt-5 text-2xl font-semibold tracking-tight text-brand-200">
                {BRAND.tagline}
              </p>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-200/80">
                {BRAND.description}
              </p>

              <ul className="mt-7 flex gap-3">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`CHOMPY on ${label} (opens in a new tab)`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-brand-200 transition-colors duration-200 hover:border-brand-400 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* explore */}
            <nav aria-label="Footer">
              <h2 className="text-eyebrow text-brand-400">Explore</h2>
              <ul className="mt-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block py-1.5 text-[0.95rem] font-semibold text-brand-200 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* contact */}
            <div>
              <h2 className="text-eyebrow text-brand-400">Get in touch</h2>
              <ul className="mt-5 flex flex-col gap-4 text-[0.95rem] text-brand-200">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-start gap-3 font-semibold transition-colors duration-200 hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" aria-hidden="true" />
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-start gap-3 font-semibold transition-colors duration-200 hover:text-white"
                  >
                    <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" aria-hidden="true" />
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="inline-flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" aria-hidden="true" />
                  <span className="not-italic">{CONTACT.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-7">
            <p className="text-sm text-brand-200/70">
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
