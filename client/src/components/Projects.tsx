import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ecommerceImg from "@assets/generated_images/E-commerce_website_project_mockup_6e041f75.png";
import dashboardImg from "@assets/generated_images/Dashboard_project_mockup_611061d3.png";
import landingImg from "@assets/generated_images/Landing_page_project_mockup_ed142037.png";
import blogImg from "@assets/generated_images/Blog_website_project_mockup_7de933e0.png";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoLink: string;
  githubLink: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A modern e-commerce website with shopping cart, product filtering, and secure checkout. Built with React and integrated payment processing.",
    image: ecommerceImg,
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive charts and data visualization. Features responsive design and dark mode support.",
    image: dashboardImg,
    tags: ["Next.js", "TypeScript", "Material UI", "Charts"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
  },
  {
    title: "Business Landing Page",
    description:
      "High-converting landing page with smooth animations and optimized performance. Includes contact forms and newsletter integration.",
    image: landingImg,
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
  },
  {
    title: "Blog Platform",
    description:
      "Content management system with markdown support, SEO optimization, and responsive design. Perfect for writers and content creators.",
    image: blogImg,
    tags: ["Next.js", "WordPress", "TypeScript", "CSS"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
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

  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <Card
        className={`overflow-hidden hover-elevate active-elevate-2 ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        } flex flex-col md:flex`}
        data-testid={`card-project-${index}`}
      >
        {/* Image Section */}
        <div className="md:w-1/2 overflow-hidden">
          <div className="relative group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 md:h-full object-cover transition-transform duration-500 group-hover:scale-110"
              data-testid={`img-project-${index}`}
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 flex flex-col">
          <CardHeader className="gap-2 space-y-0 pb-4">
            <h3 className="text-2xl font-bold text-foreground">
              {project.title}
            </h3>
          </CardHeader>

          <CardContent className="flex-1 space-y-4">
            <p className="text-foreground/70 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="font-mono text-xs"
                  data-testid={`badge-${tag.toLowerCase()}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="flex-wrap gap-3 justify-between">
            <Button
              variant="default"
              size="sm"
              asChild
              data-testid={`button-view-project-${index}`}
            >
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`link-demo-${index}`}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Demo
              </a>
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              data-testid={`button-view-github-${index}`}
            >
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`link-github-${index}`}
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          </CardFooter>
        </div>
      </Card>
    </div>
  );
}

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  // Get all unique tags from projects
  const allTags = Array.from(
    new Set(projects.flatMap((project) => project.tags))
  ).sort();

  // Filter projects based on selected tag
  const filteredProjects = selectedFilter
    ? projects.filter((project) => project.tags.includes(selectedFilter))
    : projects;

  return (
    <section id="projects" className="py-16 md:py-24 bg-accent/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Projects
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A showcase of my recent work in web development and design
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <Button
            variant={selectedFilter === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedFilter(null)}
            data-testid="filter-all"
            className="font-mono"
          >
            All Projects
          </Button>
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={selectedFilter === tag ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter(tag)}
              data-testid={`filter-${tag.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-mono"
            >
              {tag}
              {selectedFilter === tag && (
                <X className="w-3 h-3 ml-2" />
              )}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-foreground/60 text-lg">
                No projects found with this technology
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
