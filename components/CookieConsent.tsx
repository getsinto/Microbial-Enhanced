import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (consent === null) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie_consent', 'declined');
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-brand-navy text-white p-4 z-50 shadow-lg animate-fade-in-up">
      <div className="container mx-auto max-w-[1200px] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-brand-gray-light text-center sm:text-left">
          We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
        </p>
        <div className="flex-shrink-0 flex gap-4">
          <button
            onClick={handleAccept}
            className="bg-brand-green text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-green-dark transition-colors duration-300"
          >
            Accept
          </button>
          <button
            onClick={handleDecline}
            className="bg-brand-navy-light text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-gray-dark transition-colors duration-300"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;