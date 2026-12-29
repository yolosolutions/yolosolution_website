import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from 'lucide-react'
import { Logo } from '@/components/icons/Logo'
import { Container } from '@/components/ui/Container'
import { services } from '@/data/services'
import { navLinks, site } from '@/data/site'

const linkClass = 'inline-block py-2.5 text-sm text-brand-100/70 transition-colors hover:text-gold-400'
const headingClass = 'font-display text-xs font-semibold uppercase tracking-[0.14em] text-white'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <Container className="relative grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Link
            to="/"
            aria-label="YOLO Solutions home"
            className="inline-flex rounded-2xl bg-white px-5 py-3 shadow-float transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
          >
            <Logo tone="color" className="h-14 sm:h-16" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-100/70">
            A digital agency building websites, web &amp; mobile applications and smart automation for
            businesses in India and worldwide.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className={headingClass}>Company</h3>
          <ul className="mt-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className={headingClass}>Services</h3>
          <ul className="mt-3">
            {services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`} className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className={headingClass}>Get in touch</h3>
          <ul className="mt-3 text-sm text-brand-100/70">
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 py-2.5 transition-colors hover:text-gold-400">
                <Mail className="h-4 w-4 shrink-0" /> <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2.5 py-2.5 transition-colors hover:text-gold-400">
                <Phone className="h-4 w-4 shrink-0" /> {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 py-2.5 transition-colors hover:text-gold-400"
              >
                <Instagram className="h-4 w-4 shrink-0" /> {site.instagramHandle}
              </a>
            </li>
          </ul>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
          >
            Start a project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>

      <div aria-hidden="true" className="relative -mb-[3.2vw] select-none overflow-hidden px-4 text-center">
        <span className="block bg-gradient-to-b from-white/25 to-transparent bg-clip-text font-display text-[27vw] font-extrabold leading-[0.82] tracking-[-0.06em] text-transparent">
          YOLO
        </span>
      </div>

      <div className="relative border-t border-white/10 bg-brand-950">
        <Container className="flex flex-col items-center justify-between gap-2 pb-24 pt-6 sm:flex-row xl:pb-6">
          <p className="text-xs text-brand-100/50">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a
            href={site.parent.url}
            target="_blank"
            rel="noopener"
            className="py-1 text-xs text-brand-100/70 transition-colors hover:text-gold-400"
          >
            The digital division of <span className="font-semibold text-white">{site.parent.name}</span>
          </a>
          <p className="text-xs text-brand-100/50">Est. {site.founded} · {site.location}</p>
        </Container>
      </div>
    </footer>
  )
}
