import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {LogoMark} from './LogoMark';
import {SITE_CONFIG} from '../config/siteConfig';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Our Process', href: '#process'},
  {label: 'Contact', href: '#contact'},
];

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({onBookClick}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileBookClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          aria-label="AS Water Tank Cleaning home"
          className="inline-flex items-center gap-2.5 text-base sm:text-xl font-bold tracking-tight text-[#12304A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] rounded-md"
        >
          <LogoMark variant="light" className="w-8 h-8 shrink-0" />
          <span>
            AS <span className="text-[#16A6B6]">Water Tank Cleaning</span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#263746]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 border-b-2 border-transparent hover:border-[#16A6B6] hover:text-[#12304A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] transition-colors duration-150 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
          >
            Book a Cleaning
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#12304A] hover:bg-[#F6F9FB] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-sm"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#263746] hover:text-[#12304A] hover:bg-[#F6F9FB] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleMobileBookClick}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors cursor-pointer"
              >
                Book a Cleaning
              </button>
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={handleNavClick}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#12304A] bg-[#F6F9FB] border border-slate-300 hover:border-[#12304A] rounded-lg transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#16A6B6] shrink-0" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
