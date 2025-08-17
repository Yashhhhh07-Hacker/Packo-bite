import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MenuItemProps {
  title: string;
  items: string[];
  emoji: string;
  delay: number;
}

const MenuCategory = ({ title, items, emoji, delay }: MenuItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Card 
      ref={itemRef}
      className={`bg-card border-4 border-accent rounded-3xl shadow-bounce transform transition-all duration-300 hover:scale-105 wobble-hover ${isVisible ? 'pop-in' : 'opacity-0'}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <CardHeader className="text-center">
        <CardTitle className="font-street text-2xl md:text-3xl text-primary flex items-center justify-center gap-2">
          <span className="text-4xl">{emoji}</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li 
              key={index} 
              className="font-handwrite text-lg md:text-xl text-foreground text-center hover:text-accent transition-colors cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

const PriceCard = ({ delay }: { delay: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const prices = [
    { packet: "₹10", total: "₹29" },
    { packet: "₹20", total: "₹45" },
    { packet: "₹40", total: "₹75" },
    { packet: "₹50", total: "₹85" }
  ];

  return (
    <Card 
      ref={cardRef}
      className={`bg-gradient-spicy border-4 border-secondary rounded-3xl shadow-glow ${isVisible ? 'pop-in' : 'opacity-0'}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <CardHeader className="text-center">
        <CardTitle className="font-street text-3xl text-primary-foreground flex items-center justify-center gap-2">
          <span className="text-4xl">💰</span>
          Prices
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {prices.map((price, index) => (
            <div 
              key={index}
              className="flex justify-between items-center bg-primary-foreground/90 rounded-xl p-3 wobble-hover cursor-pointer"
            >
              <span className="font-handwrite text-lg text-foreground">
                {price.packet} packet + veggies
              </span>
              <span className="font-street text-xl text-accent">
                {price.total}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const MenuSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const menuCategories = [
    {
      title: "Snacks",
      emoji: "🍿",
      items: [
        "Crunchem – Chat Masala",
        "Crunchem – Masala Masti",
        "Veggie Stix – Chilli Chataka",
        "Veggie Stix – Sour Cream Onion", 
        "Too Yummy – Rings",
        "Puffcorn",
        "Nachos",
        "Lays",
        "Mad Angles"
      ]
    },
    {
      title: "Veggies",
      emoji: "🥗",
      items: [
        "Tomatoes",
        "Onions", 
        "Cucumber",
        "Capsicum",
        "Sweet Corn",
        "Carrot",
        "Cabbage"
      ]
    },
    {
      title: "Extras",
      emoji: "🧀",
      items: [
        "Paneer",
        "Cheese"
      ]
    },
    {
      title: "Sauces",
      emoji: "🌶",
      items: [
        "Mayonnaise",
        "Tomato Ketchup",
        "Green Chilli",
        "Schezwan",
        "Peri Peri",
        "Maggi Masala"
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-street text-5xl md:text-7xl text-center text-primary mb-16 ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
          Our Menu 🍽️
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Snacks - takes full width on large screens */}
          <div className="lg:col-span-2">
            <MenuCategory {...menuCategories[0]} delay={0.2} />
          </div>
          
          {/* Prices */}
          <div>
            <PriceCard delay={0.4} />
          </div>
          
          {/* Other menu categories */}
          {menuCategories.slice(1).map((category, index) => (
            <MenuCategory 
              key={category.title}
              {...category}
              delay={0.6 + (index * 0.2)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
