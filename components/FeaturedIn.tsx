import React, { useState, useEffect, useRef } from 'react';

const logos = [
    { name: 'Journal of Petroleum Technology', width: 200 },
    { name: 'Oil & Gas Journal', width: 180 },
    { name: 'World Oil', width: 150 },
    { name: 'Hart Energy', width: 160 },
];

const FeaturedIn: React.FC = () => {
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
        <section className="py-12 bg-brand-gray-light" ref={sectionRef}>
            <div className="container mx-auto px-6 max-w-[1200px]">
                <h2 className={`text-center text-sm font-bold uppercase text-brand-gray-dark tracking-widest mb-8 will-animate ${isVisible ? 'is-animated' : ''}`}>
                    As Featured In
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
                    {logos.map((logo, index) => (
                        <div 
                            key={logo.name} 
                            className={`flex items-center justify-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 will-animate ${isVisible ? 'is-animated' : ''}`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                             <span className="text-xl font-semibold text-brand-navy-light" style={{ width: `${logo.width}px` }}>{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedIn;