import React, { useState, useEffect, useRef } from 'react';

const SocialLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-brand-gray hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const FooterLink: React.FC<{ href: string; label: string }> = ({ href, label }) => (
    <li>
        <a href={href} className="text-brand-gray hover:text-brand-green transition-colors duration-300">
            {label}
        </a>
    </li>
);

const DefaultLogoIcon = () => (
    <svg className="w-10 h-10 text-brand-green" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="14" fill="currentColor" fillOpacity="0.8"/>
      <circle cx="12" cy="13" r="7" className="text-brand-green-dark" fill="currentColor"/>
      <circle cx="28" cy="27" r="5" className="text-brand-navy" fill="currentColor" fillOpacity="0.5"/>
    </svg>
);
  
const Footer: React.FC = () => {
  const [newsletterState, setNewsletterState] = useState('idle'); // idle, submitting, success, error
  const [email, setEmail] = useState('');
  const footerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = footerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;
    setNewsletterState('submitting');
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'Footer Newsletter' }),
      });
      if (!response.ok) throw new Error('Subscription failed');
      setNewsletterState('success');
      setEmail('');
    } catch (error) {
      console.error('Newsletter signup error:', error);
      setNewsletterState('error');
    }
  };

  return (
    <footer className="bg-brand-navy border-t-4 border-brand-green text-white" ref={footerRef}>
      <div className="container mx-auto px-6 py-16 max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Column 1: Company Info & Logo */}
          <div className={`md:col-span-5 will-animate ${isVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '0ms' }}>
            <a href="#home" className="inline-block mb-4">
              <div className="flex items-center gap-2">
                <DefaultLogoIcon />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white leading-tight font-heading">Microbial</span>
                  <span className="text-sm text-brand-green font-semibold tracking-widest uppercase leading-tight">Innovations</span>
                </div>
              </div>
            </a>
            <p className="text-brand-gray max-w-sm mb-4">
              Pioneering sustainable oil extraction through data-driven biotechnology.
            </p>
             <ul className="space-y-3 text-brand-gray">
                <li><a href="tel:+18005556367" className="hover:text-brand-green">+1 (800) 555-MEOR</a></li>
                <li><a href="mailto:sales@microbialinnovations.com" className="hover:text-brand-green">sales@microbialinnovations.com</a></li>
                <li><a href="mailto:info@microbialinnovations.com" className="hover:text-brand-green">info@microbialinnovations.com</a></li>
                <li>Service Areas: USA & Canada</li>
             </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div className={`md:col-span-2 will-animate ${isVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '150ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 tracking-wider uppercase font-heading">Quick Links</h3>
            <ul className="space-y-3">
              <FooterLink href="#why-us" label="Why Us" />
              <FooterLink href="#solutions" label="Solutions" />
              <FooterLink href="#case-studies" label="Case Studies" />
              <FooterLink href="#about-us" label="About Us" />
              <FooterLink href="#contact" label="Contact" />
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className={`md:col-span-2 will-animate ${isVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '300ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 tracking-wider uppercase font-heading">Resources</h3>
            <ul className="space-y-3">
              <FooterLink href="#resources" label="Whitepapers" />
              <FooterLink href="#resources" label="Blog" />
              <FooterLink href="#resources" label="FAQ" />
              <FooterLink href="#grants" label="Grants & Incentives" />
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className={`md:col-span-3 will-animate ${isVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '450ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 tracking-wider uppercase font-heading">Get MEOR Innovation Insights</h3>
            <p className="text-brand-gray mb-4 text-sm">Subscribe for exclusive industry analysis, new case studies, and research on cost-effective oil recovery.</p>
            <form onSubmit={handleNewsletterSubmit}>
                <div className="flex">
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-brand-navy-light text-white placeholder-brand-gray px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-brand-green"
                      required
                      disabled={newsletterState === 'submitting'}
                    />
                    <button 
                      type="submit" 
                      className="bg-brand-green text-white font-bold px-4 py-2 rounded-r-md hover:bg-brand-green-dark transition-colors disabled:bg-brand-gray disabled:cursor-not-allowed"
                      disabled={newsletterState === 'submitting'}
                    >
                        {newsletterState === 'submitting' ? '...' : 'Go'}
                    </button>
                </div>
                {newsletterState === 'success' && <p className="text-brand-green text-sm mt-2">Success! Please check your inbox.</p>}
                {newsletterState === 'error' && <p className="text-red-500 text-sm mt-2">An error occurred. Please try again.</p>}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-t border-brand-navy-light pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left will-animate ${isVisible ? 'is-animated' : ''}`}>
          <div className="mb-4 sm:mb-0">
            <p className="text-sm text-brand-gray-dark">
              &copy; {new Date().getFullYear()} Microbial Innovations Inc. All rights reserved.
            </p>
            <div className="text-sm text-brand-gray mt-1">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <span className="mx-2">|</span>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
          <div className="flex space-x-4">
            <SocialLink href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </SocialLink>
            <SocialLink href="#">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.793 4.649-.65.178-1.336.233-2.031.187.594 1.872 2.316 3.227 4.352 3.265-1.625 1.272-3.674 2.023-5.895 2.023-.381 0-.756-.022-1.127-.066 2.099 1.348 4.594 2.126 7.295 2.126 8.795 0 13.591-7.29 13.591-13.591 0-.206-.005-.411-.013-.615.934-.675 1.74-1.515 2.388-2.484z"></path></svg>
            </SocialLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;