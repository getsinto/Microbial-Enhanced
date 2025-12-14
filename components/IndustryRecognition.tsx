import React, { useState, useEffect, useRef } from 'react';

const GovIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l.586-.586a2 2 0 012.828 0l2 2a2 2 0 010 2.828l-5.657 5.657a2 2 0 01-2.828 0L4.293 9.707a2 2 0 010-2.828l2-2a2 2 0 012.828 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);
  
const logos = [
    { name: 'American Petroleum Institute', acronym: 'API' },
    { name: 'Society of Petroleum Engineers', acronym: 'SPE' },
    { name: 'Environmental Protection Agency Partner', acronym: 'EPA' },
];

const IndustryRecognition: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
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

        const currentRef = sectionRef.current;
        if (currentRef) {
        observer.observe(currentRef);
        }

        return () => {
        if (currentRef) {
            observer.unobserve(currentRef);
        }
        };
    }, []);

    return (
        <section id="recognition" className="py-20 bg-brand-gray-light" ref={sectionRef}>
            <div className="container mx-auto px-6 max-w-[1200px]">
                <div className={`text-center mb-12 will-animate ${isVisible ? 'is-animated' : ''}`}>
                    <h2 className="font-bold">Industry Recognized & Certified</h2>
                    <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
                        Our technology, safety, and commitment to environmental stewardship are acknowledged by key industry and government bodies.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] items-center">
                    <div 
                        className={`bg-white p-8 rounded-lg shadow-md flex items-center space-x-6 will-animate ${isVisible ? 'is-animated' : ''}`}
                        style={{ transitionDelay: '0ms' }}
                    >
                        <div className="flex-shrink-0">
                            <GovIcon />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">Government Grant Eligible</h3>
                            <p className="text-brand-navy-light">Our environmental oil recovery solutions qualify your projects for significant government grants and tax incentives in the USA and Canada.</p>
                        </div>
                    </div>
                    <div 
                        className={`bg-white p-8 rounded-lg shadow-md will-animate ${isVisible ? 'is-animated' : ''}`}
                        style={{ transitionDelay: '150ms' }}
                    >
                        <h3 className="text-xl font-bold text-center mb-4">Trusted by Industry Associations</h3>
                        <div className="flex justify-around items-center">
                            {logos.map(logo => (
                                <div key={logo.name} className="text-center" title={logo.name}>
                                    <div className="text-3xl font-black text-brand-gray-dark tracking-widest font-heading">{logo.acronym}</div>
                                    <div className="text-xs text-brand-navy-light mt-1 hidden sm:block">{logo.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndustryRecognition;