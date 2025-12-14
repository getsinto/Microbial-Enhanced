import React, { useState, useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const [companiesCount, setCompaniesCount] = useState(0);
  const [productionMin, setProductionMin] = useState(0);
  const [productionMax, setProductionMax] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Parallax effect for the background video
  useEffect(() => {
    const handleScroll = () => {
      if (videoRef.current) {
        const scrollY = window.scrollY;
        videoRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Handle video autoplay based on motion preferences
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const togglePlay = () => {
      if (prefersReducedMotionQuery.matches) {
        video.pause();
      } else {
        // The play() method returns a Promise which can be rejected if autoplay is disabled.
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.error("Video autoplay was prevented by browser policy:", error);
            // Autoplay was prevented, we can optionally show a play button to the user.
          });
        }
      }
    };

    togglePlay();

    prefersReducedMotionQuery.addEventListener('change', togglePlay);

    return () => {
      prefersReducedMotionQuery.removeEventListener('change', togglePlay);
    };
  }, []);

  // Intersection observer for number counting animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.5, // Trigger when 50% of the element is visible
      }
    );

    const currentRef = statsRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Number counting animation logic
  useEffect(() => {
    if (!isVisible) return;

    const animateCount = (
      target: number,
      setter: React.Dispatch<React.SetStateAction<number>>,
      duration = 1500
    ) => {
      let start = 0;
      const stepTime = 20; // ms
      const increment = target / (duration / stepTime);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.ceil(start));
        }
      }, stepTime);

      return timer;
    };

    const timers = [
      animateCount(50, setCompaniesCount),
      animateCount(20, setProductionMin),
      animateCount(30, setProductionMax),
    ];

    return () => {
      timers.forEach(clearInterval);
    };
  }, [isVisible]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white text-center -mt-[88px] pt-[88px] overflow-hidden">
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        autoPlay
        className="absolute top-[-10vh] left-0 w-full h-[120vh] object-cover z-0"
        poster="https://microbialinnovations.com/ovideo.mp4"
      >
        <source src="https://microbialinnovations.com/ovideo.mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-brand-navy bg-opacity-80 z-10"></div>
      
      <div className="relative z-20 px-6 flex flex-col items-center">
        <h1 className="text-white font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-up">
          Boost Oil Production with <span className="text-brand-green">Microbial Enhanced Oil Recovery</span>
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-brand-gray-light animate-fade-in-up font-sans" style={{ animationDelay: '0.2s' }}>
          Boost production, cut operational costs, and achieve your environmental targets with our proven MEOR technology for sustainable oil extraction.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a 
            href="#contact" 
            className="bg-brand-green text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-brand-green-dark transform hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg w-full sm:w-auto"
          >
            Request Free Consultation
          </a>
          <a 
            href="#case-studies" 
            className="bg-transparent border-2 border-brand-gray-light text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-brand-navy hover:border-brand-navy transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            See Proven Results
          </a>
        </div>

        <div ref={statsRef} className="flex flex-col md:flex-row gap-8 text-left animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="text-center md:text-left">
                <p className="text-4xl font-bold text-brand-green font-heading">{companiesCount}+</p>
                <p className="text-brand-gray-light font-semibold">Leading Oil Companies Trust Us</p>
            </div>
            <div className="hidden md:block border-l border-brand-gray-dark"></div>
            <div className="text-center md:text-left">
                <p className="text-4xl font-bold text-brand-green font-heading">{productionMin}-{productionMax}%</p>
                <p className="text-brand-gray-light font-semibold">Proven Production Increase</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
