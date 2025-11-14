import { useParams, Link } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

export default function BlogPost() {
  const params = useParams();
  const post = blogPosts.find((p) => p.id === params.id);

  if (!post) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="pt-24">
          <div className="max-w-4xl mx-auto px-6 py-16 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Blog Post Not Found
            </h1>
            <Button asChild>
              <Link href="/blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24">
        <article className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            {/* Back Button */}
            <Button
              variant="ghost"
              asChild
              className="mb-8"
              data-testid="button-back-to-blog"
            >
              <Link href="/blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
            </Button>

            {/* Article Header */}
            <header className="mb-12 space-y-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                {post.title}
              </h1>

              <div className="flex items-center gap-6 text-foreground/60">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {post.author.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">
                      {post.author.name}
                    </p>
                    <p className="text-sm text-foreground/60">
                      {post.author.role}
                    </p>
                  </div>
                </div>
              </Card>
            </header>

            {/* Article Content */}
            <div
              className="prose prose-lg dark:prose-invert max-w-none"
              data-testid="blog-content"
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .split("\n")
                    .map((line) => {
                      if (line.startsWith("# ")) {
                        return `<h1>${line.slice(2)}</h1>`;
                      } else if (line.startsWith("## ")) {
                        return `<h2>${line.slice(3)}</h2>`;
                      } else if (line.startsWith("### ")) {
                        return `<h3>${line.slice(4)}</h3>`;
                      } else if (line.startsWith("```")) {
                        return line.includes("```")
                          ? "<pre><code>"
                          : "</code></pre>";
                      } else if (line.trim() === "") {
                        return "<br/>";
                      }
                      return `<p>${line}</p>`;
                    })
                    .join(""),
                }}
              />
            </div>

            {/* Footer */}
            <footer className="mt-12 pt-8 border-t">
              <Button asChild data-testid="button-back-footer">
                <Link href="/blog">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to All Posts
                </Link>
              </Button>
            </footer>
          </div>
        </article>
      </main>
    </div>
  );
}
