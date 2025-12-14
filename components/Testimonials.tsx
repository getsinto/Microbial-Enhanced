import React, { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: "Microbial Innovations delivered a 25% increase in production from one of our most challenging mature fields. Their scientific approach and seamless execution make them a true partner. This technology is a game-changer.",
    name: 'John D. Carter',
    title: 'Senior Production Engineer, PetroCorp Texas',
  },
  {
    quote: "The cost savings were immediate and substantial compared to our previous chemical EOR programs. Their eco-friendly solution not only improved our bottom line but also streamlined our environmental compliance process.",
    name: 'Sarah Jenkins',
    title: 'Operations Manager, Canadian Energy Co.',
  },
];

const Testimonials: React.FC = () => {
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

  return (
    <section 
      id="testimonials" 
      className="relative py-20 bg-cover bg-center bg-fixed" 
      style={{ backgroundImage: "url('https://images.pexels.com/photos/163864/refinery-oil-industry-factory-163864.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }} 
      ref={sectionRef}
    >
      <div className="absolute inset-0 bg-brand-navy bg-opacity-80"></div>
      <div className="relative z-10 container mx-auto px-6 max-w-[1200px]">
        <div className={`text-center mb-12 will-animate ${isVisible ? 'is-animated' : ''}`}>
          <h2 className="font-bold text-white">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-brand-gray-light max-w-2xl mx-auto">
            We deliver tangible ROI and proven results. Hear it directly from leaders in the petroleum industry.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-[30px]">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className={`bg-white/80 backdrop-blur-sm p-8 rounded-lg relative shadow-lg will-animate ${isVisible ? 'is-animated' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <svg className="absolute top-4 left-4 h-12 w-12 text-brand-gray" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M9.333 7h10.4L15.667 16h4L11.333 25v-8.333H7V7h2.333zM25.333 7h-2.333v9.667h4V25h-8.333L22.667 16h-4l4.067-9z" />
              </svg>
              <blockquote className="text-brand-navy-light text-lg italic relative z-10 ml-12">
                {testimonial.quote}
              </blockquote>
              <div className="mt-6 ml-12">
                <p className="font-bold text-brand-navy font-heading">{testimonial.name}</p>
                <p className="text-brand-navy-light">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
