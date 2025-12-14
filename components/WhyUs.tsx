import React, { useState, useEffect, useRef } from 'react';

const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const DollarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1.069c0-1.18.94-2.131 2.118-2.131H15M12 18v-1.069c0-1.18-.94-2.131-2.118-2.131H9M3 10.069C3 8.94 3.94 8 5.118 8H7m10 2.069C17 13.198 16.06 14 14.882 14H13" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a11 11 0 100 22 11 11 0 000-22z" />
  </svg>
);
const ChartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const features = [
  {
    icon: <LeafIcon />,
    title: 'Sustainable & Compliant',
    description: 'Achieve your environmental targets. Our biodegradable, non-toxic microbial solutions eliminate harmful chemicals, ensuring regulatory compliance and asset protection.',
  },
  {
    icon: <DollarIcon />,
    title: 'Maximize Your ROI',
    description: 'Reduce operational costs by up to 40%. Our cost-effective oil recovery technology lowers your OPEX, delivering a faster, higher return on investment.',
  },
  {
    icon: <ChartIcon />,
    title: 'Data-Driven Performance',
    description: 'Gain a competitive edge with field-proven results. Our biotechnology oil recovery solutions are documented across North America to consistently increase oil production.',
  },
];

const WhyUs: React.FC = () => {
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
    <section id="why-us" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className={`text-center mb-12 will-animate ${isVisible ? 'is-animated' : ''}`}>
          <h2 className="font-bold">The Microbial Innovations Advantage</h2>
          <p className="mt-4 text-lg text-brand-navy-light max-w-2xl mx-auto">
            Unlock your reservoir's full potential. We provide a data-driven, sustainable, and more profitable path to Enhanced Oil Recovery.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {features.map((feature, index) => (
            <div 
                key={index} 
                className={`bg-brand-gray-light p-8 rounded-lg text-center transition-all duration-300 transform hover:-translate-y-2 shadow-md hover:shadow-xl border-b-4 border-transparent hover:border-brand-green-dark will-animate ${isVisible ? 'is-animated' : ''}`}
                style={{ transitionDelay: `${150 * index}ms` }}
            >
              <div className="text-brand-green mx-auto mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-brand-navy-light">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;