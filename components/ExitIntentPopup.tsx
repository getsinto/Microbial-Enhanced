import React, { useState, useEffect } from 'react';

const ExitIntentPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Check if mouse is near the top of the viewport
      if (e.clientY <= 0) {
        const hasSeenPopup = sessionStorage.getItem('exit_intent_seen');
        if (!hasSeenPopup) {
          setIsVisible(true);
          sessionStorage.setItem('exit_intent_seen', 'true');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'Exit Intent Popup', resourceTitle: 'MEOR Benefits Guide' }),
      });
      if (!response.ok) throw new Error('Submission failed');
      setFormState('success');
    } catch (error) {
      console.error('Exit intent submission error:', error);
      setFormState('error');
    }
  };


  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in-down">
      <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full relative">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-3 -right-3 bg-brand-navy text-white rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-brand-navy-light"
          aria-label="Close popup"
        >
          &times;
        </button>
        <div className="p-8 md:p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-brand-green mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            <h2 className="font-bold text-2xl">Before You Go...</h2>
            
            {formState === 'success' ? (
                 <div className="animate-fade-in-up">
                    <h3 className="font-bold text-2xl text-brand-green mt-4">Thank You!</h3>
                    <p className="text-brand-navy-light mt-2">Your guide is on its way to your inbox.</p>
                </div>
            ) : (
                <>
                <p className="text-brand-navy-light mt-2 mb-6">
                    Download our free guide to the top 5 benefits of MEOR and see how it dramatically lowers costs compared to traditional methods.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input 
                        type="email" 
                        placeholder="Enter your email address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-brand-gray rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-green"
                        required
                        disabled={formState === 'submitting'}
                    />
                    <button
                        type="submit"
                        disabled={formState === 'submitting'}
                        className="w-full bg-brand-green text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-brand-green-dark transition-all duration-300 disabled:bg-brand-gray"
                    >
                        {formState === 'submitting' ? 'Submitting...' : 'Download MEOR Benefits Guide'}
                    </button>
                    {formState === 'error' && <p className="text-red-600 text-sm">Could not submit. Please try again.</p>}
                </form>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;