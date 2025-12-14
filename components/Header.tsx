import React, { useState, useEffect } from 'react';

const LogoIcon = () => (
  <svg className="w-8 h-8 text-brand-green" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="20" cy="20" r="14" fill="currentColor" fillOpacity="0.8"/>
    <circle cx="12" cy="13" r="7" className="text-brand-green-dark" fill="currentColor"/>
    <circle cx="28" cy="27" r="5" className="text-brand-navy" fill="currentColor" fillOpacity="0.5"/>
  </svg>
);

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#about-us', label: 'About Us' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#resources', label: 'Resources' },
  { href: '#grants', label: 'Grants' },
  { href: '#contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Effect for initial mount animation
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Effect for scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effect to lock body scroll when menu is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const hasSolidBg = isScrolled || isOpen;

  return (
    <>
      <header className={`sticky top-0 z-50 transform transition-all duration-500 ${hasSolidBg ? 'bg-white/90 shadow-md backdrop-blur-sm' : 'bg-transparent'} ${isMounted ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container mx-auto px-6 py-4 max-w-[1200px]">
          <div className="flex items-center justify-between">
            <a href="#home" className="flex items-center gap-2">
              <>
                <LogoIcon />
                <div className="flex flex-col transition-colors duration-300">
                  <span className={`text-lg font-bold leading-tight font-heading ${hasSolidBg ? 'text-brand-navy' : 'text-white'}`}>Microbial</span>
                  <span className="text-xs text-brand-green font-semibold tracking-widest uppercase leading-tight">Innovations</span>
                </div>
              </>
            </a>
            
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className={`font-semibold transition-colors duration-300 ${isScrolled ? 'text-brand-navy-light hover:text-brand-green' : 'text-white hover:text-brand-gray-light'}`}>
                  {link.label}
                </a>
              ))}
            </nav>
            
            <div className="md:hidden">
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`focus:outline-none transition-colors duration-300 z-50 relative ${hasSolidBg ? 'text-brand-navy' : 'text-white'}`}
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
                aria-label="Toggle mobile navigation"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Fullscreen Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 z-40 bg-white transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="container mx-auto px-6 pt-28 h-full"> {/* Padding top to clear sticky header */}
          <nav className="flex flex-col items-center justify-center space-y-8 h-full -mt-20"> {/* Negative margin to better center vertically */}
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-brand-navy-light hover:text-brand-green transition-all duration-300"
                style={{
                  transitionDelay: `${index * 100}ms`,
                  transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                  opacity: isOpen ? 1 : 0,
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;