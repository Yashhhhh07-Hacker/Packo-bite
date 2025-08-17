import { useEffect, useState } from "react";

const FloatingSnack = ({ emoji, delay }: { emoji: string; delay: number }) => {
  return (
    <div 
      className="fixed text-4xl z-10 float-snack"
      style={{
        left: `${Math.random() * 80 + 10}%`,
        top: `${Math.random() * 60 + 20}%`,
        animationDelay: `${delay}s`
      }}
    >
      {emoji}
    </div>
  );
};

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const snackIcons = ["🥔", "🧀", "🌽", "🥨", "🍿"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Banner */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/lovable-uploads/c6ac926e-0b02-4b57-97fc-ddca8754c6cc.png')",
          transform: "translateZ(0)" // For parallax
        }}
      />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Floating Snack Icons */}
      {snackIcons.map((emoji, index) => (
        <FloatingSnack key={index} emoji={emoji} delay={index * 1.2} />
      ))}
      
      {/* Hero Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className={`font-street text-6xl md:text-8xl lg:text-9xl text-primary-foreground mb-6 drop-shadow-lg ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
          Pack'O'Bite
        </h1>
        
        <div className={`${isVisible ? 'bounce-in' : 'opacity-0'} delay-300`}>
          <p className="font-street text-2xl md:text-4xl lg:text-5xl text-secondary mb-8 drop-shadow-md">
            Small Packet, Big Bite!
          </p>
        </div>
        
        {/* Fun tagline */}
        <div className={`${isVisible ? 'slide-in-left' : 'opacity-0'} delay-600`}>
          <p className="font-handwrite text-xl md:text-2xl text-primary-foreground bg-primary/80 px-6 py-3 rounded-full inline-block shadow-fun">
            🎉 Bring your pack, we bring the bite! 🎉
          </p>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;