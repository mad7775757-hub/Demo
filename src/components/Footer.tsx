import {MessageCircle, Phone} from 'lucide-react';
import {
  buildWhatsappUrl,
  SERVICES,
  SITE_CONFIG,
} from '../config/siteConfig';
import {LogoMark} from './LogoMark';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({onSelectService}: FooterProps) {
  return (
    <footer className="bg-[#12304A] text-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap"
            >
              <LogoMark variant="dark" className="w-8 h-8 shrink-0" />
              <span>
                Aqua<span className="text-[#16A6B6]">Care</span> Tank Cleaning
              </span>
            </a>
            <p className="text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.tagline} Residential and commercial water tank
              cleaning services in {SITE_CONFIG.city}, Uttar Pradesh.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-[#12304A] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#16A6B6] hover:bg-[#128F9D] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-300 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="text-slate-300 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="text-slate-300 hover:text-white transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-slate-300 hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-300 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <span className="block text-xs text-slate-400">
                  Phone (Demo)
                </span>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-white hover:text-[#16A6B6] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-400">
                  Email (Demo)
                </span>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="text-white hover:text-[#16A6B6] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-400">Location</span>
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li>
                <span className="block text-xs text-slate-400">Hours</span>
                <span>{SITE_CONFIG.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.businessName}. All rights
            reserved.
          </p>
          <p>
            Demonstration business website · Demo phone and email listed.
          </p>
        </div>
      </div>
    </footer>
  );
}
