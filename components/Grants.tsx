import React, { useState, useEffect, useRef } from 'react';

const CanadaFlag = () => (
    <svg className="w-8 h-8 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81 54"><path fill="#F00" d="M0 0h81v54H0z"/><path fill="#FFF" d="M13.5 0h54v54h-54z"/><path fill="#F00" d="M43.5 24.8l-3-1.6-1.1 3.2.1-3.3-3-1.6 3.1.3 1.9-2.7 1.8 2.7 3.1-.3-3 1.6.1 3.3-1-3.2zM40.5 18l1.9 4.3h4.7l-3.8 2.7 1.4 4.2-3.8-2.6-3.8 2.6 1.4-4.2-3.8-2.7h4.7z"/></svg>
);
const USAFlag = () => (
    <svg className="w-8 h-8 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7410 3900"><path fill="#b22234" d="M0 0h7410v3900H0z"/><path stroke="#fff" strokeWidth="300" d="M0 450h7410m0 600H0m0 600h7410m0 600H0m0 600h7410m0 600H0"/><path fill="#3c3b6e" d="M0 0h2964v2100H0z"/><g fill="#fff"><g id="s18"><g id="s9"><path id="s" d="M247 90l70 216-182-134h224L177 306z"/><use href="#s" y="420"/><use href="#s" y="840"/><use href="#s" y="1260"/><use href="#s" y="1680"/></g><use href="#s9" x="247"/></g><use href="#s18" x="494"/><use href="#s18" x="988"/><use href="#s18" x="1482"/><use href="#s18" x="1976"/><use href="#s18" x="2470"/></g></svg>
);

const canadianPrograms = [
    'Clean Technology Data Strategy Fund',
    'Provincial Environmental Innovation Incentives',
    'Scientific Research & Experimental Development (SR&ED) Tax Credits',
    'Strategic Innovation Fund (SIF)',
];

const usaPrograms = [
    'Department of Energy (DOE) Advanced Technology Grants',
    'State-Level Environmental Protection Grants',
    'Tax Incentives for Clean Energy (e.g., 45Q)',
    'Federal Research & Development (R&D) Tax Credits',
];

const howWeHelp = [
    {
        title: 'Eligibility Assessment',
        description: 'We identify all national and provincial/state programs your MEOR project qualifies for to maximize your funding potential.',
        icon: <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
    },
    {
        title: 'Application Assistance',
        description: 'Our experts help prepare compelling applications, complete with ROI calculations and technical documentation.',
        icon: <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
    },
    {
        title: 'Compliance Support',
        description: 'We ensure your project documentation meets the stringent reporting requirements for grant compliance and approval.',
        icon: <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    }
];

const useAnimateOnScroll = (threshold = 0.1) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        },
        { threshold }
      );
  
      const currentRef = ref.current;
      if (currentRef) {
        observer.observe(currentRef);
      }
  
      return () => {
        if (currentRef) {
          observer.unobserve(currentRef);
        }
      };
    }, []);
  
    return [ref, isVisible] as const;
};

const Grants: React.FC = () => {
  const [titleRef, isTitleVisible] = useAnimateOnScroll();
  const [programsRef, isProgramsVisible] = useAnimateOnScroll();
  const [helpRef, isHelpVisible] = useAnimateOnScroll();
  const [storiesRef, isStoriesVisible] = useAnimateOnScroll();
  const [ctaRef, isCtaVisible] = useAnimateOnScroll();

  return (
    <section id="grants" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div ref={titleRef} className={`text-center mb-16 will-animate ${isTitleVisible ? 'is-animated' : ''}`}>
          <h2 className="font-bold">Secure Funding for Your MEOR Project</h2>
          <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
            Our team helps you navigate and secure government grants that support sustainable oil extraction technologies in the USA and Canada.
          </p>
        </div>

        <div ref={programsRef} className="grid md:grid-cols-2 gap-[30px] mb-20">
            <div className={`bg-brand-gray-light p-8 rounded-lg shadow-md will-animate ${isProgramsVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '0ms' }}>
                <div className="flex items-center mb-4">
                    <CanadaFlag />
                    <h3 className="font-bold">Canadian Programs</h3>
                </div>
                <ul className="space-y-3">
                    {canadianPrograms.map(program => (
                        <li key={program} className="flex items-start">
                             <svg className="flex-shrink-0 h-6 w-6 text-brand-green mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                             <span className="text-brand-navy-light">{program}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className={`bg-brand-gray-light p-8 rounded-lg shadow-md will-animate ${isProgramsVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '150ms' }}>
                <div className="flex items-center mb-4">
                    <USAFlag />
                    <h3 className="font-bold">USA Programs</h3>
                </div>
                <ul className="space-y-3">
                    {usaPrograms.map(program => (
                        <li key={program} className="flex items-start">
                             <svg className="flex-shrink-0 h-6 w-6 text-brand-green mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                             <span className="text-brand-navy-light">{program}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div ref={helpRef}>
            <div className={`text-center mb-12 will-animate ${isHelpVisible ? 'is-animated' : ''}`}>
                <h2 className="font-bold">How We Help You Secure Funding</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-[30px] text-center mb-20">
                {howWeHelp.map((item, index) => (
                    <div 
                        key={item.title} 
                        className={`bg-white p-8 rounded-lg shadow-md border-b-4 border-brand-green will-animate ${isHelpVisible ? 'is-animated' : ''}`}
                        style={{ transitionDelay: `${index * 150}ms` }}
                    >
                        <div className="flex justify-center text-brand-green mb-4">{item.icon}</div>
                        <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                        <p className="text-brand-navy-light">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
        
        <div ref={storiesRef}>
             <div className={`text-center mb-12 will-animate ${isStoriesVisible ? 'is-animated' : ''}`}>
                <h2 className="font-bold">Grant Success Stories</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-[30px] max-w-5xl mx-auto mb-20">
                <div className={`bg-brand-navy text-white p-8 rounded-lg shadow-md will-animate ${isStoriesVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '0ms' }}>
                    <p className="text-2xl italic">An Alberta operator secured over <span className="font-bold text-brand-green">$500,000</span> in provincial clean tech funding, accelerating their MEOR project deployment.</p>
                </div>
                 <div className={`bg-brand-navy text-white p-8 rounded-lg shadow-md will-animate ${isStoriesVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '150ms' }}>
                    <p className="text-2xl italic">A Texas-based company cut their initial project costs by <span className="font-bold text-brand-green">60%</span> by leveraging federal R&D tax credits and state environmental grants.</p>
                </div>
            </div>
        </div>

        <div ref={ctaRef} className={`bg-brand-green text-white text-center p-12 rounded-lg shadow-xl will-animate ${isCtaVisible ? 'is-animated' : ''}`}>
            <h2 className="font-bold mb-4">Explore Your Funding Options</h2>
            <p className="max-w-2xl mx-auto mb-8 opacity-90">Our specialists provide a complimentary assessment of your project's eligibility for government grants and incentives.</p>
            <a 
                href="#contact" 
                className="bg-brand-navy text-white font-bold py-3 px-10 rounded-lg text-lg hover:bg-brand-navy-light transform hover:scale-105 transition-all duration-300 shadow-lg inline-block"
            >
                Schedule Grant Consultation
            </a>
        </div>
      </div>
    </section>
  );
};

export default Grants;