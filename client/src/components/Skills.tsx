import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiMui,
  SiSupabase,
  SiGit,
  SiGithub,
  SiWordpress,
} from "react-icons/si";
import { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  category: "Frontend" | "Backend" | "Tools";
  level: number;
}

const skills: Skill[] = [
  { name: "React", icon: SiReact, category: "Frontend", level: 90 },
  { name: "Next.js", icon: SiNextdotjs, category: "Frontend", level: 85 },
  { name: "TypeScript", icon: SiTypescript, category: "Frontend", level: 85 },
  { name: "JavaScript", icon: SiJavascript, category: "Frontend", level: 95 },
  { name: "HTML5", icon: SiHtml5, category: "Frontend", level: 95 },
  { name: "CSS3", icon: SiCss3, category: "Frontend", level: 90 },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend", level: 90 },
  { name: "Material UI", icon: SiMui, category: "Frontend", level: 80 },
  { name: "Supabase", icon: SiSupabase, category: "Backend", level: 75 },
  { name: "Git", icon: SiGit, category: "Tools", level: 85 },
  { name: "GitHub", icon: SiGithub, category: "Tools", level: 85 },
  { name: "WordPress", icon: SiWordpress, category: "Tools", level: 90 },
];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            setProgress(skill.level);
          }, index * 100);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [skill.level, index]);

  const Icon = skill.icon;

  return (
    <Card
      ref={cardRef}
      className={`p-6 hover-elevate active-elevate-2 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-md">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{skill.name}</h3>
            <Badge variant="secondary" className="text-xs mt-1">
              {skill.category}
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Proficiency</span>
            <span className="text-foreground font-medium">{skill.level}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Skills & Expertise
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Proficient in modern web technologies with a strong foundation in
            frontend development and design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
