import React, { useState, useEffect, useRef } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
  const [consent, setConsent] = useState(false);
  const [step, setStep] = useState(1);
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

  const handleNext = () => {
     // Basic validation for step 1
    const name = (document.getElementById('full-name') as HTMLInputElement)?.value;
    const company = (document.getElementById('company') as HTMLInputElement)?.value;
    const email = (document.getElementById('email') as HTMLInputElement)?.value;
    if (name && company && email) {
      setStep(2);
    } else {
      // Simple alert, could be replaced with better validation UI
      alert('Please fill out all required fields.');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState('submitting');
    
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.marketingConsent = consent ? 'true' : 'false';

    try {
      // Send the data to a backend API endpoint.
      // This endpoint will securely use an API key to send the email.
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      setFormState('success');
    } catch (error) {
      console.error('Submission error:', error);
      setFormState('error');
    }
  };


  return (
    <section id="contact" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className={`text-center mb-12 will-animate ${isVisible ? 'is-animated' : ''}`}>
          <h2 className="font-bold">Solve Your Oil Recovery Challenges</h2>
          <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
            Our MEOR experts are ready to build a data-driven plan to increase your oil production sustainably. Start the conversation today.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row-reverse gap-12">
          {/* Form Section */}
          <div className={`lg:w-2/3 bg-brand-gray-light p-8 rounded-lg shadow-md will-animate ${isVisible ? 'is-animated' : ''}`} style={{ transitionDelay: '150ms' }}>
             <h3 className="font-bold mb-2">Request a Free Consultation</h3>
             <div className="mb-6 flex items-center justify-between">
                <p className="text-brand-navy-light">Step {step} of 2</p>
                <div className="flex items-center">
                    <div className={`w-12 h-2 rounded-full transition-colors ${step >= 1 ? 'bg-brand-green' : 'bg-brand-gray'}`}></div>
                    <div className={`w-12 h-2 rounded-full ml-1 transition-colors ${step >= 2 ? 'bg-brand-green' : 'bg-brand-gray'}`}></div>
                </div>
             </div>
             
             {formState === 'success' ? (
                <div className="text-center py-12 bg-white rounded-lg animate-fade-in-up" style={{animationDuration: '0.5s'}}>
                    <svg className="w-16 h-16 text-brand-green mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h3 className="font-bold text-2xl">Thank you for contacting us!</h3>
                    <p className="text-brand-navy-light mt-2 max-w-md mx-auto">We've received your message and will respond within 24 business hours. A confirmation has been sent to your email.</p>
                </div>
             ) : (
                <form onSubmit={handleSubmit} className="relative min-h-[480px]">
                  {/* Step 1 */}
                  <div className={`space-y-6 transition-opacity duration-300 ${step === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="full-name" className="block text-sm font-semibold text-brand-navy">Full Name*</label>
                        <input type="text" name="full-name" id="full-name" autoComplete="name" className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" required />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-brand-navy">Company Name*</label>
                        <input type="text" name="company" id="company" autoComplete="organization" className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" required />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-brand-navy">Email Address*</label>
                      <input type="email" name="email" id="email" autoComplete="email" className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" required />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-brand-navy">Phone Number</label>
                      <input type="tel" name="phone" id="phone" autoComplete="tel" className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                    </div>
                     <div>
                      <button 
                        type="button" 
                        onClick={handleNext}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-brand-navy hover:bg-brand-navy-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-navy-light transition-transform transform hover:scale-105"
                      >
                        Next: Project Details
                      </button>
                    </div>
                  </div>

                  {/* Step 2 */}
                   <div className={`absolute top-0 left-0 w-full space-y-6 transition-opacity duration-300 ${step === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="primary-interest" className="block text-sm font-semibold text-brand-navy">Primary Interest</label>
                          <select id="primary-interest" name="primary-interest" className="mt-1 block w-full px-3 py-2 border border-brand-gray bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-green">
                            <option>Consultation</option>
                            <option>Case Studies</option>
                            <option>Technical Info</option>
                            <option>Pricing</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="location" className="block text-sm font-semibold text-brand-navy">Project Location (State/Province)</label>
                          <input type="text" name="location" id="location" className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-brand-navy">Message / Project Details</label>
                        <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-3 py-2 border border-brand-gray rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green" placeholder="Tell us about your reservoir and challenges..." required></textarea>
                      </div>
                      <div className="flex items-start">
                        <div className="flex items-center h-5">
                          <input id="consent" name="consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="focus:ring-brand-green h-4 w-4 text-brand-green border-gray-300 rounded" />
                        </div>
                        <div className="ml-3 text-sm">
                          <label htmlFor="consent" className="font-medium text-brand-navy-light">I would like to receive industry insights and updates from Microbial Innovations.</label>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={() => setStep(1)} className="w-1/3 flex justify-center py-3 px-4 border border-brand-gray rounded-lg shadow-sm text-lg font-medium text-brand-navy bg-white hover:bg-gray-50">Back</button>
                        <button 
                          type="submit" 
                          disabled={formState === 'submitting'}
                          className="w-2/3 flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green-dark transition-transform transform hover:scale-105 disabled:bg-brand-gray disabled:scale-100 disabled:cursor-not-allowed"
                        >
                          {formState === 'submitting' ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Submitting...
                            </>
                          ) : 'Request Free Consultation'}
                        </button>
                      </div>
                      {formState === 'error' && (
                        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <span>Something went wrong. Please try again.</span>
                        </div>
                      )}
                   </div>
              </form>
             )}
          </div>
          {/* Contact Info Section */}
          <div className={`lg:w-1/3 will-animate ${isVisible ? 'is-animated' : ''}`}>
            <h3 className="font-bold mb-4 text-brand-green">Contact Information</h3>
            <div className="space-y-4 text-lg">
               <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 mt-1 text-brand-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href="tel:+18005556367" className="text-brand-navy-light hover:text-brand-green">+1 (800) 555-MEOR (6367)</a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 mt-1 text-brand-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <div>
                  <p className="font-semibold">Sales Inquiries</p>
                  <a href="mailto:sales@microbialinnovations.com" className="text-brand-navy-light hover:text-brand-green">sales@microbialinnovations.com</a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 mt-1 text-brand-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <div>
                  <p className="font-semibold">General Inquiries</p>
                  <a href="mailto:info@microbialinnovations.com" className="text-brand-navy-light hover:text-brand-green">info@microbialinnovations.com</a>
                </div>
              </div>
            </div>
            <div className="mt-8 bg-brand-gray-light p-6 rounded-lg text-center shadow-md">
              <h3 className="font-bold mb-3">Prefer to talk now?</h3>
              <p className="text-brand-navy-light mb-4">Schedule a call with our technical team at your convenience.</p>
              <a href="https://calendly.com/your-company/demo" target="_blank" rel="noopener noreferrer" className="bg-brand-navy text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-brand-navy-light transition-all transform hover:scale-105 inline-block">Schedule a Call</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
