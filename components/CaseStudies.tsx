import React, { useState, useEffect, useRef } from 'react';

const caseStudiesData = [
  {
    title: 'Junior Oil Company - Alberta, Canada',
    challenge: 'The Challenge: Declining production and high water cut in a mature Alberta field were eroding profitability and threatening the asset\'s viability.',
    solution: 'The Solution: We deployed a customized MEOR treatment over a 6-month pilot project, targeting specific zones with a proprietary microbial blend for enhanced oil recovery.',
    quote: {
      text: "The results surpassed our expectations. The production increase and ROI timeline have fundamentally changed the economics of this asset for us.",
      author: 'Mark Riley, Operations Manager',
    },
    results: [
      '28% Oil Production Increase',
      '35% Water Cut Reduction',
      '8-Month Full ROI Achieved',
      'Zero Environmental Incidents',
    ],
    image: 'https://images.pexels.com/photos/2228122/pexels-photo-2228122.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Mid-Size Operator - Texas, USA',
    challenge: 'The Challenge: High operational costs from chemical EOR in a key Permian Basin asset were squeezing margins and limiting reinvestment.',
    solution: 'The Solution: Our team replaced the client\'s existing chemical program with a tailored microbial treatment, designed to reduce OPEX and improve sweep efficiency.',
    quote: {
        text: "Microbial Innovations provided a solution that was not only more effective but also significantly cheaper and safer for our team and the environment.",
        author: 'Elena Garcia, Senior Production Engineer',
    },
    results: [
      '$2.3M Annual OPEX Savings',
      '22% Sustained Production Increase',
      '5+ Years of Well Life Extension',
      '100% Elimination of Hazardous Chemicals',
    ],
    image: 'https://images.unsplash.com/photo-1621258124116-324295ab8232?q=80&w=800&auto=format=fit',
  },
  {
    title: 'Environmental Remediation Project',
    challenge: 'The Challenge: A legacy oil field required fast, cost-effective cleanup of hydrocarbon soil contamination to meet strict regulatory deadlines before decommissioning.',
    solution: 'The Solution: We applied a specialized bioremediation formula using hydrocarbon-degrading microbes, accelerating the natural breakdown of contaminants.',
    quote: {
        text: "The speed and efficacy of the bioremediation process were remarkable, allowing us to meet our regulatory deadlines ahead of schedule and under budget.",
        author: 'David Chen, Environmental Compliance Lead'
    },
    results: [
      '85% Contamination Reduction in 12 Months',
      '100% Compliance with State & Federal Targets',
      '40% Cost Reduction vs. Excavation',
      'Full Restoration of Soil Health',
    ],
    image: 'https://images.pexels.com/photos/6990422/pexels-photo-6990422.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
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

const CaseStudyCard: React.FC<{ study: typeof caseStudiesData[0] }> = ({ study }) => {
    const [ref, isVisible] = useAnimateOnScroll(0.2);
    return (
        <div ref={ref} className={`bg-white rounded-lg shadow-md overflow-hidden will-animate ${isVisible ? 'is-animated' : ''}`}>
            <div className="grid md:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div>
                <h3 className="font-bold">{study.title}</h3>
                <div className="mt-6">
                    <p className="text-brand-navy-light mt-2">{study.challenge}</p>
                </div>
                <div className="mt-4">
                    <p className="text-brand-navy-light mt-2">{study.solution}</p>
                </div>
                <blockquote className="mt-6 border-l-4 border-brand-green pl-4 italic text-brand-navy-light">
                    "{study.quote.text}"
                    <footer className="mt-2 not-italic text-sm text-brand-navy font-semibold">{study.quote.author}</footer>
                </blockquote>
                </div>
            </div>
            <div className="bg-gray-50 p-8 lg:p-12">
                <h4 className="font-bold text-brand-navy text-2xl mb-6 font-heading">Key Results</h4>
                <ul className="space-y-4">
                {study.results.map((result, i) => (
                    <li key={i} className="flex items-start">
                    <svg className="flex-shrink-0 h-6 w-6 text-brand-green mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="ml-3 text-brand-navy text-lg">{result}</span>
                    </li>
                ))}
                </ul>
                <img 
                src={study.image} 
                alt={`Image illustrating results for ${study.title}`} 
                className="mt-8 rounded-md shadow-sm aspect-video object-cover" 
                loading="lazy"
                />
            </div>
            </div>
            <div className="bg-brand-gray-dark/10 p-6 text-center">
                <a href="#contact" className="bg-brand-green text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-brand-green-dark transform hover:scale-105 transition-all duration-300 shadow-lg inline-block">
                    Get Similar Results - Contact Us
                </a>
            </div>
        </div>
    );
};

const StatsSection = () => {
    const [ref, isVisible] = useAnimateOnScroll(0.5);
    const [counts, setCounts] = useState([0, 0, 0, 0]);
    const statsConfig = [
        { value: 1.2, label: 'Barrels of Additional Oil Recovered', suffix: 'M+', isFloat: true },
        { value: 24, label: 'Average Production Increase', suffix: '%' },
        { value: 5000, label: 'Tons of CO2 Emissions Prevented', suffix: '+' },
        { value: 50, label: 'Successful MEOR Projects', suffix: '+' },
    ];

    useEffect(() => {
        if (!isVisible) return;
    
        const timers = statsConfig.map((stat, index) => {
          let start = 0;
          const target = stat.value;
          const duration = 1500;
          const stepTime = 20;
          const increment = target / (duration / stepTime);
    
          return setInterval(() => {
            start += increment;
            if (start >= target) {
              setCounts(prev => {
                const newCounts = [...prev];
                newCounts[index] = target;
                return newCounts;
              });
              clearInterval(timers[index]);
            } else {
                setCounts(prev => {
                    const newCounts = [...prev];
                    newCounts[index] = start;
                    return newCounts;
                });
            }
          }, stepTime);
        });
    
        return () => timers.forEach(clearInterval);
      }, [isVisible]);


      const formatValue = (value: number, config: typeof statsConfig[0]) => {
        if (config.isFloat) {
            return value.toFixed(1);
        }
        if (config.value > 1000) {
            return Math.ceil(value).toLocaleString();
        }
        return Math.ceil(value);
      }
    
      return (
        <div ref={ref} className="mt-20">
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-[30px] text-center">
                {statsConfig.map((stat, index) => (
                    <div 
                        key={stat.label} 
                        className={`bg-white p-6 rounded-lg shadow-md will-animate ${isVisible ? 'is-animated' : ''}`}
                        style={{ transitionDelay: `${index * 150}ms` }}
                    >
                        <p className="text-4xl font-black text-brand-green font-heading">{formatValue(counts[index], stat)}{stat.suffix}</p>
                        <p className="mt-2 text-sm font-semibold text-brand-navy">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


const CaseStudies: React.FC = () => {
  const [titleRef, isTitleVisible] = useAnimateOnScroll();
  const [ctaRef, isCtaVisible] = useAnimateOnScroll();
  return (
    <section id="case-studies" className="py-20 bg-brand-gray-light">
      <div className="container mx-auto px-6 max-w-[1200px]">
        {/* Hero */}
        <div ref={titleRef} className={`text-center mb-16 will-animate ${isTitleVisible ? 'is-animated' : ''}`}>
          <h2 className="font-bold">Proven Results Across North America</h2>
          <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
            See how we help oil companies achieve a significant oil production increase, lower operational costs, and meet sustainability goals.
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-16">
          {caseStudiesData.map((study, index) => (
            <CaseStudyCard key={index} study={study} />
          ))}
        </div>

        {/* Statistics Section */}
        <StatsSection />
        
        {/* CTA */}
        <div ref={ctaRef} className={`mt-20 bg-brand-navy text-white text-center p-12 rounded-lg shadow-xl will-animate ${isCtaVisible ? 'is-animated' : ''}`}>
            <h2 className="font-bold mb-4">Get the Full Data</h2>
            <p className="text-brand-gray-light max-w-2xl mx-auto mb-8">Download our comprehensive report featuring in-depth data and analysis from all our field projects.</p>
            <a 
                href="#"
                className="bg-brand-green text-white font-bold py-3 px-10 rounded-lg text-lg hover:bg-brand-green-dark transform hover:scale-105 transition-all duration-300 shadow-lg inline-flex items-center"
            >
                <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Full Case Study
            </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;