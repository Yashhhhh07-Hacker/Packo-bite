import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-warm">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className={`font-street text-5xl md:text-7xl text-primary mb-12 ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
          About Us 🍟
        </h2>
        
        <div className={`bg-card rounded-3xl p-8 md:p-12 shadow-fun ${isVisible ? 'slide-in-left' : 'opacity-0'} delay-300`}>
          <p className="font-handwrite text-xl md:text-2xl leading-relaxed text-foreground">
            We're just here to make your taste buds dance! 💃 At Pack'O'Bite, we mix your favorite packet snacks with fresh veggies, cheese, and sauces. Perfect for quick bites with friends! 👯‍♀️
          </p>
          
          <div className={`mt-8 flex flex-wrap justify-center gap-4 text-4xl ${isVisible ? 'slide-in-right' : 'opacity-0'} delay-600`}>
            <span className="float-snack">🌶️</span>
            <span className="float-snack" style={{ animationDelay: '1s' }}>🧀</span>
            <span className="float-snack" style={{ animationDelay: '2s' }}>🥒</span>
            <span className="float-snack" style={{ animationDelay: '3s' }}>🍅</span>
            <span className="float-snack" style={{ animationDelay: '4s' }}>🌽</span>
          </div>
          
          <div className={`mt-8 ${isVisible ? 'pop-in' : 'opacity-0'} delay-900`}>
            <p className="font-street text-lg md:text-xl text-accent">
              🎯 Fresh • Fun • Flavorful 🎯
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;