import React, { useState, useEffect, useRef } from 'react';

const approachItems = [
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547z" /><path strokeLinecap="round" strokeLinejoin="round" d="M14.752 8.752l.016-.016" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.248 14.248l.016-.016" /></svg>,
        title: 'Science-Backed Methodology',
        description: 'Our rigorous R&D in biotechnology oil recovery ensures predictable, reliable results for your project.',
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
        title: 'Customized Solutions',
        description: 'We tailor every microbial formula to your reservoir\'s unique conditions for maximum oil production increase.',
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
        title: 'Continuous Optimization',
        description: 'We constantly monitor performance, providing data-driven insights to ensure optimal, long-term recovery rates.',
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
        title: 'Environmental Stewardship',
        description: 'Our commitment to sustainable oil extraction guides every solution we develop and deploy for our clients.',
    },
];

const teamMembers = [
    { 
        name: 'Dr. Alisha Chen', 
        role: 'Chief Microbiologist', 
        img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=500',
        bio: 'With a Ph.D. in Microbial Genetics, Dr. Chen leads our research and development, pioneering new strains for optimal reservoir performance.',
        linkedin: '#' 
    },
    { 
        name: 'David Miller', 
        role: 'Head of Petroleum Engineering', 
        img: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=500',
        bio: 'A 20-year industry veteran, David bridges the gap between our lab and the field, ensuring seamless and effective project deployment.',
        linkedin: '#' 
    },
    { 
        name: 'Dr. Samuel Jones', 
        role: 'Environmental Science Lead', 
        img: 'https://images.pexels.com/photos/837358/pexels-photo-837358.jpeg?auto=compress&cs=tinysrgb&w=500',
        bio: 'Dr. Jones ensures our solutions meet the highest environmental standards, focusing on biodegradability and long-term ecosystem health.',
        linkedin: '#' 
    },
];

const values = ['Innovation', 'Sustainability', 'Integrity', 'Results-Driven'];

const LinkedInIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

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

const About: React.FC = () => {
    const [titleRef, isTitleVisible] = useAnimateOnScroll();
    const [missionRef, isMissionVisible] = useAnimateOnScroll();
    const [approachRef, isApproachVisible] = useAnimateOnScroll();
    const [teamRef, isTeamVisible] = useAnimateOnScroll();
    const [valuesRef, isValuesVisible] = useAnimateOnScroll();

    return (
        <section id="about-us" className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-[1200px]">
                <div ref={titleRef} className={`text-center mb-16 will-animate ${isTitleVisible ? 'is-animated' : ''}`}>
                    <h2 className="font-bold">Pioneering Sustainable Oil Extraction</h2>
                    <p className="mt-4 text-lg text-brand-navy-light max-w-3xl mx-auto">
                        At Microbial Innovations, we harness biotechnology to create sustainable and highly effective Enhanced Oil Recovery solutions.
                    </p>
                </div>

                <div ref={missionRef} className={`grid md:grid-cols-2 gap-12 items-center mb-20 will-animate ${isMissionVisible ? 'is-animated' : ''}`}>
                    <div>
                        <img
                            src="https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800" 
                            alt="Microbial Innovations scientists collaborating in a modern research laboratory." 
                            className="rounded-lg shadow-md"
                            loading="lazy"
                        />
                    </div>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-bold mb-2">Our Mission</h3>
                            <p className="text-brand-navy-light">Our mission is to deliver advanced, cost-effective Microbial Enhanced Oil Recovery (MEOR) solutions that maximize our clients' production while setting new standards for environmental stewardship.</p>
                        </div>
                        <div>
                            <h3 className="font-bold mb-2">Our Vision</h3>
                            <p className="text-brand-navy-light">Our vision is to be the leading MEOR provider in North America, making sustainable oil extraction the industry standard through data-driven biotechnology.</p>
                        </div>
                    </div>
                </div>

                <div ref={approachRef}>
                    <div className={`text-center mb-12 will-animate ${isApproachVisible ? 'is-animated' : ''}`}>
                        <h2 className="font-bold">Our Approach</h2>
                        <p className="mt-4 text-lg text-brand-navy-light max-w-2xl mx-auto">A fusion of cutting-edge science and field-proven expertise.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[30px] mb-20">
                        {approachItems.map((item, index) => (
                            <div 
                                key={index} 
                                className={`bg-brand-gray-light p-6 rounded-lg text-center border-t-4 border-brand-green will-animate ${isApproachVisible ? 'is-animated' : ''}`}
                                style={{ transitionDelay: `${index * 150}ms` }}
                            >
                                <div className="text-brand-green mx-auto mb-4">{item.icon}</div>
                                <h4 className="text-lg font-bold text-brand-navy mb-2 font-heading">{item.title}</h4>
                                <p className="text-brand-navy-light text-sm">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div ref={teamRef}>
                    <div className={`text-center mb-12 will-animate ${isTeamVisible ? 'is-animated' : ''}`}>
                        <h2 className="font-bold">Meet Our Experts</h2>
                        <p className="mt-4 text-lg text-brand-navy-light max-w-2xl mx-auto">
                           With decades of combined experience, our multidisciplinary team is at the forefront of biotechnology oil recovery.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        {teamMembers.map((member, index) => (
                           <div 
                                key={member.name} 
                                className={`bg-brand-gray-light/50 p-6 rounded-lg text-center will-animate transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${isTeamVisible ? 'is-animated' : ''}`}
                                style={{ transitionDelay: `${index * 150}ms` }}
                           >
                               <img 
                                   className="w-40 h-40 mx-auto rounded-full shadow-md mb-4 object-cover ring-4 ring-white" 
                                   src={member.img} 
                                   alt={`Portrait of ${member.name}, ${member.role}`} 
                                   loading="lazy"
                                />
                               <h3 className="text-xl font-bold">{member.name}</h3>
                               <p className="text-brand-green font-semibold">{member.role}</p>
                               <p className="text-sm text-brand-navy-light mt-3 min-h-[6rem]">{member.bio}</p>
                               <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-brand-navy-light hover:text-brand-green" aria-label={`LinkedIn profile for ${member.name}`}>
                                  <LinkedInIcon />
                               </a>
                           </div>
                        ))}
                    </div>
                </div>

                 <div ref={valuesRef}>
                    <div className={`text-center mb-12 will-animate ${isValuesVisible ? 'is-animated' : ''}`}>
                        <h2 className="font-bold">Our Core Values</h2>
                        <p className="mt-4 text-lg text-brand-navy-light max-w-2xl mx-auto">
                           The principles that guide our work and define our commitment to you.
                        </p>
                    </div>
                     <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
                        {values.map((value, index) => (
                            <div 
                                key={value} 
                                className={`bg-brand-navy text-white text-center p-6 rounded-lg shadow-md will-animate ${isValuesVisible ? 'is-animated' : ''}`}
                                style={{ transitionDelay: `${index * 150}ms` }}
                            >
                                <p className="text-xl font-semibold font-heading">{value}</p>
                            </div>
                        ))}
                     </div>
                </div>

            </div>
        </section>
    );
};

export default About;