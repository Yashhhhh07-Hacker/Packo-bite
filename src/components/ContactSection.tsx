import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone } from "lucide-react";
import { toast } from "sonner";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://formspree.io/f/xanbkovk', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast.success("Message sent! We'll get back to you soon! 🎉");
        e.currentTarget.reset();
      } else {
        toast.error("Oops! Something went wrong. Please try again!");
      }
    } catch (error) {
      toast.error("Oops! Something went wrong. Please try again!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-warm">
      <div className="max-w-4xl mx-auto">
        <h2 className={`font-street text-5xl md:text-7xl text-center text-primary mb-16 ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
          Contact Us 📞
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Phone Number Card */}
          <Card className={`bg-gradient-spicy border-4 border-secondary rounded-3xl shadow-glow ${isVisible ? 'slide-in-left' : 'opacity-0'} delay-300`}>
            <CardHeader className="text-center">
              <CardTitle className="font-street text-3xl text-primary-foreground flex items-center justify-center gap-3">
                <Phone className="w-8 h-8" />
                Call Us!
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <a 
                href="tel:+919316847358" 
                className="font-street text-3xl md:text-4xl text-secondary hover:text-secondary-glow transition-colors wobble-hover inline-block"
              >
                +91 93168 47358
              </a>
              <p className="font-handwrite text-lg text-primary-foreground mt-4">
                🕒 Ready to take your order!
              </p>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card className={`bg-card border-4 border-accent rounded-3xl shadow-bounce ${isVisible ? 'slide-in-right' : 'opacity-0'} delay-600`}>
            <CardHeader className="text-center">
              <CardTitle className="font-street text-3xl text-primary flex items-center justify-center gap-2">
                <span className="text-4xl">💬</span>
                Drop a Message!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    name="name"
                    placeholder="Your Name 😊"
                    required
                    className="border-2 border-accent/50 rounded-xl font-handwrite text-lg focus:border-accent"
                  />
                </div>
                <div>
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Your Phone Number 📱"
                    required
                    className="border-2 border-accent/50 rounded-xl font-handwrite text-lg focus:border-accent"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="What's on your mind? 🤔"
                    required
                    rows={4}
                    className="border-2 border-accent/50 rounded-xl font-handwrite text-lg focus:border-accent resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-hero border-0 font-street text-xl py-6 rounded-xl shadow-fun hover:shadow-bounce transition-all duration-300 wobble-hover"
                >
                  {isSubmitting ? "Sending... 🚀" : "Send Message! 🎉"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;