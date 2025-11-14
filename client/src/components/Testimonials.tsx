import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "TechStart Inc",
    content:
      "Working with this developer was an absolute pleasure. The attention to detail and ability to translate our vision into a beautiful, functional website exceeded our expectations. Highly professional and responsive throughout the project.",
    initials: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Founder & CEO",
    company: "DataFlow Solutions",
    content:
      "Our e-commerce platform has never looked better. The responsive design works flawlessly across all devices, and the performance improvements have significantly increased our conversion rate. Outstanding work!",
    initials: "MC",
  },
  {
    name: "Amina Malik",
    role: "Marketing Director",
    company: "Creative Agency Pro",
    content:
      "From the initial consultation to the final delivery, the entire process was smooth and professional. The developer's expertise in React and modern web technologies really shows in the final product. Would definitely recommend!",
    initials: "AM",
  },
];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <Card
        className="hover-elevate active-elevate-2 h-full"
        data-testid={`card-testimonial-${index}`}
      >
        <CardContent className="p-6 space-y-6">
          {/* Quote Icon */}
          <div className="text-primary">
            <Quote className="w-10 h-10" />
          </div>

          {/* Testimonial Content */}
          <p
            className="text-foreground/80 leading-relaxed text-lg italic"
            data-testid={`text-quote-${index}`}
          >
            "{testimonial.content}"
          </p>

          {/* Author Info */}
          <div className="flex items-center gap-4 pt-4 border-t">
            <Avatar data-testid={`avatar-${index}`}>
              {testimonial.avatar && (
                <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
              )}
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {testimonial.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <p
                className="font-semibold text-foreground"
                data-testid={`text-author-name-${index}`}
              >
                {testimonial.name}
              </p>
              <p
                className="text-sm text-foreground/60"
                data-testid={`text-author-role-${index}`}
              >
                {testimonial.role} at {testimonial.company}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Client Testimonials
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
