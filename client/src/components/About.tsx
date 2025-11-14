import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { GraduationCap, Code, Briefcase } from "lucide-react";
import profileImg from "@assets/generated_images/Professional_developer_portrait_photo_e2f219cb.png";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const timeline: TimelineItem[] = [
  {
    year: "2021",
    title: "Intermediate (ICS)",
    description: "Completed Intermediate in Computer Science, building foundation in programming and computer fundamentals",
    icon: GraduationCap,
  },
  {
    year: "2022",
    title: "Frontend Development Course",
    description: "Completed comprehensive online frontend development bootcamp, mastering React, TypeScript, and modern web technologies",
    icon: Code,
  },
  {
    year: "2023 - Present",
    title: "Professional Developer",
    description: "2 years of hands-on experience building responsive websites, e-commerce platforms, and custom WordPress solutions",
    icon: Briefcase,
  },
];

function TimelineItem({ item, index }: { item: TimelineItem; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Icon = item.icon;

  return (
    <div
      ref={itemRef}
      className={`flex gap-6 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
      data-testid={`timeline-item-${index}`}
    >
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {index < timeline.length - 1 && (
          <div className="w-0.5 h-full bg-border mt-2" />
        )}
      </div>

      <div className="pb-8 flex-1">
        <div className="font-mono text-sm text-primary mb-1">{item.year}</div>
        <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
        <p className="text-foreground/70 leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section id="about" className="py-16 md:py-24 bg-background" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            About Me
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            My journey as a frontend developer and web designer
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Profile Image */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Card className="overflow-hidden p-0">
              <img
                src={profileImg}
                alt="Professional developer portrait"
                className="w-full h-auto object-cover"
                data-testid="img-profile"
              />
            </Card>
          </div>

          {/* Timeline */}
          <div className="space-y-6">
            <div
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Card className="p-6 mb-8">
                <p className="text-foreground/80 leading-relaxed">
                  I'm a passionate frontend developer with a keen eye for design
                  and 2 years of professional experience. I specialize in creating
                  beautiful, responsive websites using modern technologies like
                  React, Next.js, and TypeScript. My expertise extends to
                  WordPress development and I have foundational knowledge in
                  backend development with Supabase. I love transforming ideas
                  into pixel-perfect, user-friendly web experiences.
                </p>
              </Card>
            </div>

            <div className="space-y-0">
              {timeline.map((item, index) => (
                <TimelineItem key={item.year} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
