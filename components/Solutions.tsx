import React, { useState, useEffect, useRef } from 'react';

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const keyFeatures = [
    'Achieve a 20-30% oil production increase',
    'Significantly reduce water cut and oil viscosity',
    '100% biodegradable for environmental oil recovery',
    'Highly cost-effective compared to chemical EOR',
    'Adaptable to a wide range of reservoir conditions',
];

const benefits = [
    { title: 'Economic Benefits', description: 'Cut operational costs by 30-40%. Maximize the value of mature assets and increase overall ROI with our cost-effective oil recovery solutions.', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1.069c0-1.18.94-2.131 2.118-2.131H15M12 18v-1.069c0-1.18-.94-2.131-2.118-2.131H9M3 10.069C3 8.94 3.94 8 5.118 8H7m10 2.069C17 13.198 16.06 14 14.882 14H13" /></svg> },
    { title: 'Environmental Benefits', description: 'Meet your sustainability targets with zero toxic discharge. Our biodegradable solutions reduce your carbon footprint and simplify regulatory compliance.', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { title: 'Operational Benefits', description: 'Implement treatments easily using existing infrastructure with no additional CAPEX. Our non-corrosive process is safe for all your equipment.', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
    { title: 'Long-Term Viability', description: 'Longitudinal studies show that an MEOR treatment program can provide sustained production benefits for months to years after application, as microbial populations establish themselves in reservoir conditions. In addition to increased production, lower maintenance and cleaner oil, the production decline is dramatically reduced.', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> }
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

const ROICalculator: React.FC = () => {
    const [dailyProduction, setDailyProduction] = useState(500);
    const [oilPrice, setOilPrice] = useState(75);
    const [opCost, setOpCost] = useState(15);
    const [email, setEmail] = useState('');
    const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
    const [ref, isVisible] = useAnimateOnScroll();

    // Constants for calculation
    const ASSUMED_PRODUCTION_INCREASE_RATE = 0.25; // 25%
    const ASSUMED_OPEX_REDUCTION_RATE = 0.35; // 35%
    const ASSUMED_TREATMENT_COST = 150000; // Annual treatment cost

    // Derived values (real-time calculation)
    const productionIncreaseBPD = dailyProduction * ASSUMED_PRODUCTION_INCREASE_RATE;
    const additionalAnnualRevenue = productionIncreaseBPD * oilPrice * 365;
    const annualOpSavings = dailyProduction * opCost * ASSUMED_OPEX_REDUCTION_RATE * 365;
    const totalAnnualValue = additionalAnnualRevenue + annualOpSavings;
    const estimatedROI = ((totalAnnualValue - ASSUMED_TREATMENT_COST) / ASSUMED_TREATMENT_COST) * 100;

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setFormState('submitting');
        const reportData = {
            email,
            dailyProduction,
            oilPrice,
            opCost,
            estimatedROI,
            additionalAnnualRevenue,
            annualOpSavings,
            totalAnnualValue
        };

        try {
            const response = await fetch('/api/send-roi-report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reportData),
            });
            if (!response.ok) throw new Error('Server error');
            setFormState('success');
        } catch (error) {
            console.error('ROI submission error:', error);
            setFormState('error');
        }
    };

    const InfoTooltip: React.FC<{text: string}> = ({ text }) => (
        <span className="group relative ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-gray-dark cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="absolute bottom-full mb-2 w-48 bg-brand-navy text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none left-1/2 -translate-x-1/2 z-10">
                {text}
            </span>
        </span>
    );

    return (
        <div ref={ref} className={`bg-white p-8 md:p-12 rounded-lg shadow-xl border-t-4 border-brand-green will-animate ${isVisible ? 'is-animated' : ''}`}>
            <h3 className="font-bold text-center text-2xl md:text-3xl mb-2">Interactive ROI Calculator</h3>
            <p className="text-brand-navy-light text-center max-w-2xl mx-auto mb-8">Adjust the sliders to model your potential ROI with our MEOR solutions. See how increased production and reduced costs impact your bottom line.</p>
            
            {formState === 'success' ? (
                 <div className="text-center py-12 bg-brand-gray-light rounded-lg animate-fade-in-up">
                    <svg className="w-16 h-16 text-brand-green mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h3 className="font-bold text-2xl">Report Sent!</h3>
                    <p className="text-brand-navy-light mt-2 max-w-md mx-auto">A detailed ROI analysis based on your inputs has been sent to <strong>{email}</strong>.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* --- Input Column --- */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="dailyProduction" className="flex items-center text-sm font-semibold text-brand-navy">Current Daily Production (bpd) <InfoTooltip text="Your current average barrels of oil produced per day." /></label>
                            <input
                                type="range"
                                id="dailyProduction"
                                min="50"
                                max="5000"
                                step="50"
                                value={dailyProduction}
                                onChange={(e) => setDailyProduction(Number(e.target.value))}
                                className="w-full h-2 bg-brand-gray rounded-lg appearance-none cursor-pointer mt-2"
                            />
                            <div className="text-right font-bold text-brand-navy">{dailyProduction.toLocaleString()} bpd</div>
                        </div>
                        <div>
                            <label htmlFor="oilPrice" className="flex items-center text-sm font-semibold text-brand-navy">Current Oil Price ($/barrel) <InfoTooltip text="The current market price per barrel for your crude."/></label>
                            <input
                                type="range"
                                id="oilPrice"
                                min="40"
                                max="120"
                                step="1"
                                value={oilPrice}
                                onChange={(e) => setOilPrice(Number(e.target.value))}
                                className="w-full h-2 bg-brand-gray rounded-lg appearance-none cursor-pointer mt-2"
                            />
                            <div className="text-right font-bold text-brand-navy">${oilPrice}/barrel</div>
                        </div>
                        <div>
                            <label htmlFor="opCost" className="flex items-center text-sm font-semibold text-brand-navy">Operational Cost ($/barrel) <InfoTooltip text="Your current operational expenditure (OPEX) to produce one barrel of oil."/></label>
                            <input
                                type="range"
                                id="opCost"
                                min="5"
                                max="50"
                                step="1"
                                value={opCost}
                                onChange={(e) => setOpCost(Number(e.target.value))}
                                className="w-full h-2 bg-brand-gray rounded-lg appearance-none cursor-pointer mt-2"
                            />
                            <div className="text-right font-bold text-brand-navy">${opCost}/barrel</div>
                        </div>
                         <div>
                            <label htmlFor="email-roi" className="block text-sm font-semibold text-brand-navy">Your Email to Receive Report*</label>
                            <input 
                                type="email" 
                                name="email-roi" 
                                id="email-roi" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email" 
                                className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" 
                                placeholder="name@company.com"
                                required 
                            />
                        </div>
                        <button type="submit" className="w-full bg-brand-green text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-green-dark transition-all duration-300 transform hover:scale-105 disabled:bg-brand-gray disabled:cursor-not-allowed" disabled={formState === 'submitting'}>
                            {formState === 'submitting' ? 'Sending...' : 'Get My Detailed Report'}
                        </button>
                        {formState === 'error' && <p className="text-red-600 text-sm text-center">Failed to send report. Please try again.</p>}
                    </form>
                    
                    {/* --- Output Column --- */}
                    <div className="text-center bg-brand-gray-light p-8 rounded-lg space-y-4">
                        <div>
                            <p className="text-lg text-brand-navy font-semibold">Estimated First-Year ROI</p>
                            <p className="text-6xl font-black text-brand-green font-heading my-2">{Math.round(estimatedROI)}%</p>
                        </div>
                        <div className="border-t border-brand-gray pt-4 space-y-3 text-left">
                            <div className="flex justify-between items-center">
                                <span className="text-brand-navy-light">Additional Annual Revenue:</span>
                                <span className="font-bold text-brand-navy">{formatCurrency(additionalAnnualRevenue)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-brand-navy-light">Annual OPEX Savings:</span>
                                <span className="font-bold text-brand-navy">{formatCurrency(annualOpSavings)}</span>
                            </div>
                            <div className="flex justify-between items-center text-lg">
                                <span className="text-brand-navy-light font-semibold">Total Annual Value:</span>
                                <span className="font-bold text-brand-green">{formatCurrency(totalAnnualValue)}</span>
                            </div>
                        </div>
                         <p className="text-xs text-brand-gray-dark mt-4">
                            *Estimates are based on average results (25% production increase, 35% OPEX reduction) and an assumed annual treatment cost of {formatCurrency(ASSUMED_TREATMENT_COST)}. Your actual results may vary.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}


const Solutions: React.FC = () => {
    const [titleRef, isTitleVisible] = useAnimateOnScroll();
    const [productRef, isProductVisible] = useAnimateOnScroll();
    const [benefitsTitleRef, isBenefitsTitleVisible] = useAnimateOnScroll();
    const [benefitsCardsRef, isBenefitsCardsVisible] = useAnimateOnScroll();
    const [datasheetRef, isDatasheetVisible] = useAnimateOnScroll();
    const [demoRef, isDemoVisible] = useAnimateOnScroll();

  return (
    <section id="solutions" className="py-20 bg-brand-gray-light">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div ref={titleRef} className={`text-center mb-16 will-animate ${isTitleVisible ? 'is-animated' : ''}`}>
          <h2 className="font-bold">Microbial Enhanced Oil Recovery (MEOR) Solutions</h2>
          <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
            Our advanced biotechnology unlocks untapped reserves, safely increasing your oil production while enhancing sustainability.
          </p>
        </div>

        <div ref={productRef} className={`bg-white p-8 md:p-12 rounded-lg shadow-md mb-20 will-animate ${isProductVisible ? 'is-animated' : ''}`}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <span className="text-brand-green font-semibold uppercase tracking-wider">Our Premier Product</span>
                    <h3 className="mt-2 mb-4 font-bold">MEOR Microbial Treatment System</h3>
                    <p className="text-brand-navy-light mb-6">
                        This proprietary system uses data-driven microbiology to revitalize mature fields. It's the powerful, eco-friendly alternative for cost-effective oil recovery, outperforming conventional EOR methods.
                    </p>
                    <ul className="space-y-3">
                        {keyFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                            <CheckIcon />
                            <span className="ml-3 text-brand-navy">{feature}</span>
                        </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <img 
                      src="https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=800" 
                      alt="Microscopic view of beneficial microbes used in MEOR treatment" 
                      className="rounded-lg shadow-md"
                      loading="lazy" 
                    />
                </div>
            </div>
        </div>

        <div className="mb-20">
            <ROICalculator />
        </div>
        
        <div className="mb-20">
            <div ref={benefitsTitleRef} className={`text-center mb-12 will-animate ${isBenefitsTitleVisible ? 'is-animated' : ''}`}>
                <h2 className="font-bold">A Trifecta of Benefits</h2>
            </div>
            <div ref={benefitsCardsRef} className="grid md:grid-cols-2 lg:grid-cols-2 gap-[30px] text-center">
                {benefits.map((benefit, index) => (
                    <div 
                        key={benefit.title} 
                        className={`bg-white p-8 rounded-lg shadow-md will-animate ${isBenefitsCardsVisible ? 'is-animated' : ''}`}
                        style={{ transitionDelay: `${index * 150}ms` }}
                    >
                        <div className="flex justify-center text-brand-green mb-4">{benefit.icon}</div>
                        <h4 className="text-xl font-bold text-brand-navy mb-3 font-heading">{benefit.title}</h4>
                        <p className="text-brand-navy-light">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </div>

        <div ref={datasheetRef} className={`mb-20 bg-white p-8 rounded-lg shadow-md text-center sm:text-left sm:flex items-center justify-between will-animate ${isDatasheetVisible ? 'is-animated' : ''}`}>
            <div>
                <h3 className="font-bold">MEOR vs. Chemical EOR: A Data Comparison</h3>
                <p className="text-brand-navy-light mt-1">Download our data sheet comparing the costs, benefits, and environmental impact.</p>
            </div>
            <a href="#" className="bg-brand-navy text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-navy-light transition-all transform hover:scale-105 inline-block mt-4 sm:mt-0">
                Download Comparison
            </a>
        </div>

        <div ref={demoRef} className={`bg-brand-navy text-white text-center p-12 rounded-lg shadow-xl will-animate ${isDemoVisible ? 'is-animated' : ''}`}>
            <h2 className="font-bold mb-4">Ready for a Technical Demo?</h2>
            <p className="text-brand-gray-light max-w-2xl mx-auto mb-8">Let our experts walk you through the science and data, and build a custom proposal for your specific reservoir challenges.</p>
            <a 
                href="#contact" 
                className="bg-brand-green text-white font-bold py-3 px-10 rounded-lg text-lg hover:bg-brand-green-dark transform hover:scale-105 transition-all duration-300 shadow-lg inline-block"
            >
                Schedule Technical Demo
            </a>
        </div>
      </div>
    </section>
  );
};

export default Solutions;