import React, { useState } from 'react';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  resourceTitle: string;
}

const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({ isOpen, onClose, resourceTitle }) => {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'Resource Download', resourceTitle }),
      });
      if (!response.ok) throw new Error('Submission failed');
      setFormState('success');
      // Here you would typically trigger the file download
      console.log(`Triggering download for: ${resourceTitle}`);
      // Auto-close modal after success
      setTimeout(() => {
        onClose();
        setFormState('idle'); // Reset for next time
        setEmail('');
      }, 2000);
    } catch (error) {
      console.error('Lead capture error:', error);
      setFormState('error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in-down" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full relative" onClick={e => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-brand-navy text-white rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-brand-navy-light"
          aria-label="Close modal"
        >
          &times;
        </button>
        <div className="p-8">
          {formState === 'success' ? (
            <div className="text-center animate-fade-in-up">
                <svg className="w-16 h-16 text-brand-green mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h2 className="font-bold text-xl">Thank You!</h2>
                <p className="text-brand-navy-light mt-2">Your download will begin shortly, and a copy has been sent to your email.</p>
            </div>
          ) : (
            <>
              <h2 className="font-bold text-xl">Get Access to Your Document</h2>
              <p className="text-brand-navy-light mt-2 mb-4">
                  Please provide your email to download: <span className="font-semibold text-brand-navy">"{resourceTitle}"</span>
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input 
                      type="email" 
                      placeholder="Enter your work email" 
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
                      {formState === 'submitting' ? 'Submitting...' : 'Download Now'}
                  </button>
                  {formState === 'error' && <p className="text-red-600 text-sm text-center">Could not submit. Please try again.</p>}
              </form>
              <p className="text-xs text-brand-gray-dark mt-4 text-center">By downloading, you agree to receive relevant communications from Microbial Innovations.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadCaptureModal;