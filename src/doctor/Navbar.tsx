import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/amera-logo.svg';

// Official æ monogram. Swap the file at this one path to change the symbol (header + favicon).
const ICON_SRC = '/brand/amera-icon.svg';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#appointment' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'top-0 bg-white shadow-md border-b border-brand-border'
            : 'top-0 md:top-[40px] bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[84px] lg:h-[96px] flex items-center justify-between gap-4">
            {/* Logo */}
            <button
              onClick={() => handleNav('#home')}
              className="flex items-center flex-shrink-0 py-2 pr-4"
              aria-label="Amera Eyecare: back to top"
            >
              <img src={ICON_SRC} alt="" width={56} height={56} className="block flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 xl:w-14 xl:h-14 mr-2.5 xl:mr-3" />
              <img src={logo} alt="Amera Eyecare" width={150} height={70} className="block h-auto w-[124px] sm:w-[132px] xl:w-[150px]" />
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-brand-dark text-sm font-medium hover:text-brand-primary transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary rounded-full transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* Desktop CTA & Accessibility Controls */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center bg-brand-section p-1 rounded-xl border border-brand-border text-xs font-semibold text-brand-dark">
                <button
                  onClick={() => document.documentElement.setAttribute('data-font-size', 'sm')}
                  title="Small Text"
                  className="px-2 py-1 hover:text-brand-primary transition-colors"
                >
                  A-
                </button>
                <span className="text-brand-border">|</span>
                <button
                  onClick={() => document.documentElement.setAttribute('data-font-size', 'md')}
                  title="Default Text"
                  className="px-2 py-1 hover:text-brand-primary transition-colors"
                >
                  A
                </button>
                <span className="text-brand-border">|</span>
                <button
                  onClick={() => document.documentElement.setAttribute('data-font-size', 'lg')}
                  title="Large Text"
                  className="px-2 py-1 hover:text-brand-primary transition-colors"
                >
                  A+
                </button>
              </div>

              <button
                onClick={() => handleNav('#appointment')}
                className="btn-primary text-sm py-2.5 px-5"
              >
                Book Consultation
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              aria-label="Toggle menu"
              className="lg:hidden w-11 h-11 rounded-xl border border-brand-border bg-white/80 backdrop-blur-sm flex items-center justify-center text-brand-dark hover:text-brand-primary transition-colors flex-shrink-0"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-[88px] ${scrolled ? '' : 'md:top-[128px]'} left-4 right-4 max-w-md ml-auto max-h-[calc(100vh-140px)] overflow-y-auto rounded-3xl border border-brand-border bg-white shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="px-5 py-5 border-b border-brand-border bg-brand-bg">
            <div className="flex items-center gap-3">
              <img src={ICON_SRC} alt="" width={44} height={44} className="block w-11 h-11" />
              <img src={logo} alt="Amera Eyecare" width={128} height={60} className="block h-auto w-[128px]" />
            </div>
          </div>

          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="flex items-center justify-between w-full text-left text-brand-dark font-medium py-3 px-4 rounded-2xl hover:bg-brand-section hover:text-brand-primary transition-all"
              >
                <span>{link.label}</span>
                <span className="text-brand-primary text-sm">→</span>
              </button>
            ))}
          </div>

          <div className="px-4 pb-5">
            <button
              onClick={() => handleNav('#appointment')}
              className="btn-primary w-full justify-center"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </>
  );
}