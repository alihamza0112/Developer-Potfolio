import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { blogPosts } from "@/data/blogPosts";
import { Navigation } from "@/components/Navigation";

export default function Blog() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12 space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Blog
              </h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Insights, tutorials, and thoughts on web development and design
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <Card
                  key={post.id}
                  className="flex flex-col hover-elevate active-elevate-2"
                  data-testid={`card-blog-${post.id}`}
                >
                  <CardHeader className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-foreground/60">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-xl font-bold text-foreground line-clamp-2">
                      {post.title}
                    </h2>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <p className="text-foreground/70 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {post.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                          data-testid={`badge-${tag.toLowerCase()}`}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter>
                    <Button
                      variant="ghost"
                      asChild
                      className="w-full"
                      data-testid={`button-read-${post.id}`}
                    >
                      <Link href={`/blog/${post.id}`}>
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
