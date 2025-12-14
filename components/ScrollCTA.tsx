import React, { useState, useEffect } from 'react';

const ScrollCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const footerHeight = 400;

      const show = scrollPosition > documentHeight * 0.4 && (documentHeight - scrollPosition - windowHeight) > footerHeight;
      setIsVisible(show);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div
      className={`fixed bottom-24 md:bottom-8 right-8 z-40 transition-all duration-500 ease-in-out ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
      }`}
    >
      <div className="bg-white rounded-lg shadow-2xl p-6 border-l-4 border-brand-green max-w-sm">
        <h3 className="font-bold text-lg text-brand-navy">See Our Proven Results</h3>
        <p className="text-brand-navy-light mt-1 mb-4">
          Explore real-world data from our successful MEOR projects across North America.
        </p>
        <a
          href="#case-studies"
          className="bg-brand-navy text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-navy-light transition-all duration-300 inline-block"
        >
          See Proven Results
        </a>
      </div>
    </div>
  );
};

export default ScrollCTA;