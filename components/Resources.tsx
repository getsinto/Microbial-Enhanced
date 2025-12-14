import React, { useState, useEffect, useRef } from 'react';
import LeadCaptureModal from './LeadCaptureModal';

type ResourceCategory = 'Whitepapers' | 'Technical Docs' | 'Insights' | 'Webinars';

const resourcesData = {
  Whitepapers: [
    { title: 'The Ultimate Guide to MEOR Science', description: 'An in-depth look at the microbiological processes that drive Microbial Enhanced Oil Recovery.', type: 'pdf' },
    { title: 'Data Report: Environmental Benefits of MEOR', description: 'Analyzing the eco-friendly advantages, from reduced emissions to full biodegradability.', type: 'pdf' },
    { title: 'Free Report: MEOR vs. Chemical EOR Cost Analysis', description: 'A data-driven comparison of the economic viability and ROI of biotechnology oil recovery.', type: 'pdf' },
    { title: 'Guide to Securing Green Oil Recovery Grants', description: 'Navigate and secure grants for sustainable EOR projects in the USA & Canada.', type: 'pdf' },
  ],
  'Technical Docs': [
    { title: 'Product Spec Sheet: MI-TREAT-200', description: 'Detailed technical data, composition, and performance metrics for our primary MEOR formula.', type: 'pdf' },
    { title: 'Safety Data Sheet (SDS)', description: 'Comprehensive safety, handling, and storage information for all our microbial products.', type: 'pdf' },
    { title: 'Standard Implementation Guidelines (SIG)', description: 'A step-by-step guide for field engineers on the successful deployment of our MEOR system.', type: 'pdf' },
    { title: 'Regulatory Compliance Datasheet', description: 'Documentation outlining our adherence to EPA, AER, and other relevant regulatory bodies.', type: 'pdf' },
  ],
  Insights: [
    { title: 'Top 5 Trends Shaping the Future of MEOR', description: 'Explore innovations and market forces accelerating the adoption of Microbial Enhanced Oil Recovery.', type: 'article' },
    { title: 'Navigating New Environmental Regulations', description: 'How proactive adoption of green tech like MEOR creates a competitive advantage in the oil & gas sector.', type: 'article' },
    { title: 'Case Study Deep Dive: Unlocking Value in Alberta', description: 'A closer look at the data and decisions behind one of our most successful projects.', type: 'article' },
  ],
  Webinars: [
    { title: 'On-Demand Webinar: Intro to MEOR Technology', description: 'A comprehensive overview for executives on the principles and benefits of Microbial EOR.', type: 'video' },
    { title: 'On-Demand Webinar: Case Study Analysis', description: 'Watch our experts break down the results from our latest successful field deployments.', type: 'video' },
    { title: 'On-Demand Webinar: Technical Deep-Dive', description: 'A session for petroleum engineers on the science of tailoring microbes for reservoir suitability.', type: 'video' },
  ],
};

const faqData = [
  {
    question: 'What is the typical implementation process?',
    answer: 'We begin with a detailed analysis of your reservoir data (fluid, rock, temperature). Our lab then customizes a microbial blend. We implement the solution non-disruptively using your existing injection wells, followed by continuous data monitoring and optimization.',
  },
  {
    question: 'What is the expected ROI and cost structure?',
    answer: 'Clients typically achieve a full ROI within 8-18 months. This is driven by the oil production increase and operational cost savings of up to 40% compared to chemical EOR. Our pricing is based on the volume and complexity of the treatment program.',
  },
  {
    question: 'Are the microbes environmentally safe?',
    answer: 'Yes. We use naturally occurring, non-pathogenic microbes that are completely biodegradable. Our environmental oil recovery solutions produce zero toxic discharge, simplifying regulatory compliance and ensuring site safety.',
  },
  {
    question: 'How does MEOR affect existing well infrastructure?',
    answer: 'Our solutions are non-corrosive and 100% safe for all standard oilfield equipment. There is no risk of bio-fouling or damage to your assets. In fact, our microbes can help mitigate issues like souring (H₂S) and paraffin buildup.',
  },
];

const DownloadIcon = () => <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const ReadIcon = () => <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const WatchIcon = () => <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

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

const FaqItem: React.FC<{ q: string, a: string, id: string }> = ({ q, a, id }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-brand-gray">
            <h3>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex justify-between items-center text-left py-4"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${id}`}
                >
                    <span className="text-lg font-semibold text-brand-navy">{q}</span>
                    <span className="text-brand-green transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'}}>
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </span>
                </button>
            </h3>
            <div 
              id={`faq-answer-${id}`}
              className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <div className="pb-4 text-brand-navy-light">
                    {a}
                </div>
            </div>
        </div>
    );
};


const Resources: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ResourceCategory>('Whitepapers');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalResourceTitle, setModalResourceTitle] = useState('');
  const [titleRef, isTitleVisible] = useAnimateOnScroll();
  const [tabsRef, isTabsVisible] = useAnimateOnScroll();
  const [ctaRef, isCtaVisible] = useAnimateOnScroll();
  const [faqRef, isFaqVisible] = useAnimateOnScroll();
  
  const [ctaEmail, setCtaEmail] = useState('');
  const [ctaFormState, setCtaFormState] = useState('idle');

  const handleDownloadClick = (title: string) => {
    setModalResourceTitle(title);
    setIsModalOpen(true);
  };

  const handleCtaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCtaFormState('submitting');
    try {
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: ctaEmail, source: 'Resources CTA Newsletter' }),
        });
        if (!response.ok) throw new Error('Subscription failed');
        setCtaFormState('success');
        setCtaEmail('');
    } catch (error) {
        console.error('CTA subscription error:', error);
        setCtaFormState('error');
    }
  };
  
  const getButton = (type: string, title: string) => {
    const buttonContent = {
      pdf: <><DownloadIcon /> Download PDF</>,
      article: <><ReadIcon /> Read Article</>,
      video: <><WatchIcon /> Watch Webinar</>,
    }[type] || 'Learn More';
    
    return (
      <button 
        onClick={() => type === 'pdf' ? handleDownloadClick(title) : null}
        className="inline-flex items-center justify-center w-full sm:w-auto mt-4 bg-brand-navy text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-navy-light transition-all duration-300 self-start"
      >
        {buttonContent}
      </button>
    );
  }

  return (
    <>
      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resourceTitle={modalResourceTitle}
      />
      <section id="resources" className="py-20 bg-brand-gray-light">
        <div className="container mx-auto px-6 max-w-[1200px]">
          <div ref={titleRef} className={`text-center mb-12 will-animate ${isTitleVisible ? 'is-animated' : ''}`}>
            <h2 className="font-bold">Resource Library</h2>
            <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
              Deepen your understanding of MEOR with our collection of technical documents, research, and industry insights.
            </p>
          </div>

          <div ref={tabsRef}>
            <div role="tablist" aria-label="Resource categories" className="flex justify-center border-b-2 border-brand-gray mb-12 flex-wrap">
                {(Object.keys(resourcesData) as ResourceCategory[]).map((tab, index) => (
                <button
                    key={tab}
                    id={`tab-${index}`}
                    role="tab"
                    aria-selected={activeTab === tab}
                    aria-controls={`tabpanel-${index}`}
                    onClick={() => setActiveTab(tab)}
                    className={`py-3 px-6 font-semibold text-lg transition-colors duration-300 focus:outline-none ${activeTab === tab ? 'text-brand-green border-b-4 border-brand-green' : 'text-brand-gray-dark hover:text-brand-navy'}`}
                >
                    {tab}
                </button>
                ))}
            </div>

            {(Object.keys(resourcesData) as ResourceCategory[]).map((category, index) => (
                <div
                    key={category}
                    id={`tabpanel-${index}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${index}`}
                    className={`grid md:grid-cols-2 lg:grid-cols-2 gap-[30px] ${activeTab === category ? '' : 'hidden'}`}
                >
                    {resourcesData[category].map((item, itemIndex) => (
                        <div 
                            key={itemIndex} 
                            className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between border-l-4 border-brand-green animate-fade-in-up"
                            style={{ animationDuration: '0.5s', animationDelay: `${itemIndex * 50}ms` }}
                        >
                        <div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-brand-navy-light mb-4">{item.description}</p>
                        </div>
                        {getButton(item.type, item.title)}
                        </div>
                    ))}
                </div>
            ))}
          </div>
          
          <div ref={ctaRef} className={`mt-20 bg-brand-navy text-white p-8 rounded-lg shadow-xl text-center will-animate ${isCtaVisible ? 'is-animated' : ''}`}>
            <h3 className="font-bold text-2xl">Get New Research First</h3>
            <p className="mt-2 text-brand-gray-light max-w-xl mx-auto">Get exclusive access to our latest MEOR research, case studies, and industry analysis.</p>
            <form onSubmit={handleCtaSubmit} className="mt-6 max-w-lg mx-auto flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={ctaEmail}
                onChange={(e) => setCtaEmail(e.target.value)}
                className="w-full bg-brand-navy-light text-white placeholder-brand-gray px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green" 
                required 
                disabled={ctaFormState === 'submitting'}
              />
              <button 
                type="submit" 
                className="bg-brand-green text-white font-bold py-3 px-6 rounded-md hover:bg-brand-green-dark transition-colors disabled:bg-brand-gray"
                disabled={ctaFormState === 'submitting'}
              >
                {ctaFormState === 'submitting' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
             {ctaFormState === 'success' && <p className="text-brand-green text-sm mt-2">Thank you for subscribing!</p>}
             {ctaFormState === 'error' && <p className="text-red-500 text-sm mt-2">Something went wrong. Please try again.</p>}
          </div>
          
          <div ref={faqRef} className={`mt-20 max-w-4xl mx-auto will-animate ${isFaqVisible ? 'is-animated' : ''}`}>
              <div className="text-center mb-12">
                  <h2 className="font-bold">Frequently Asked Questions</h2>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                  {faqData.map((faq, index) => (
                      <FaqItem key={index} q={faq.question} a={faq.answer} id={String(index)} />
                  ))}
              </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Resources;