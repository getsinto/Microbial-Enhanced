import React from 'react';

const StickyCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm p-4 z-40 border-t border-brand-gray">
      <a
        href="#contact"
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green-dark transition-transform transform hover:scale-105"
      >
        Request Consultation
      </a>
    </div>
  );
};

export default StickyCTA;
