export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: "getting-started-react-typescript",
    title: "Getting Started with React and TypeScript",
    excerpt:
      "Learn how to set up a React project with TypeScript and understand the benefits of type safety in your applications.",
    content: `
# Getting Started with React and TypeScript

TypeScript has become an essential tool for modern web development, especially when working with React. In this guide, I'll walk you through setting up a React project with TypeScript and explain why this combination is so powerful.

## Why TypeScript with React?

TypeScript provides static type checking, which helps catch errors during development rather than at runtime. This is especially valuable in React applications where:

- Component props can be clearly defined
- State management becomes more predictable
- IDE support and autocomplete improve dramatically
- Refactoring becomes safer and easier

## Setting Up Your Project

The easiest way to start a React + TypeScript project is using Vite:

\`\`\`bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
\`\`\`

## Defining Component Props

One of the first things you'll do is define types for your component props:

\`\`\`typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'primary' }) => {
  return (
    <button className={\`btn btn-\${variant}\`} onClick={onClick}>
      {label}
    </button>
  );
};
\`\`\`

## Best Practices

1. Always define types for props and state
2. Use TypeScript's utility types (Partial, Pick, Omit)
3. Leverage type inference where possible
4. Create separate type definition files for complex types

## Conclusion

TypeScript with React creates a robust development experience that catches errors early and makes your code more maintainable. Start small, add types gradually, and you'll quickly see the benefits.
    `,
    date: "2025-10-15",
    readTime: "5 min read",
    tags: ["React", "TypeScript", "Tutorial"],
    author: {
      name: "Frontend Developer",
      role: "Web Developer",
    },
  },
  {
    id: "tailwind-css-best-practices",
    title: "Tailwind CSS: Best Practices for Modern Web Development",
    excerpt:
      "Discover how to use Tailwind CSS effectively in your projects with these proven best practices and tips.",
    content: `
# Tailwind CSS: Best Practices for Modern Web Development

Tailwind CSS has revolutionized how we approach styling in web development. Here are my favorite practices for using Tailwind effectively.

## 1. Use Configuration Wisely

Customize your \`tailwind.config.js\` to match your design system:

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
}
\`\`\`

## 2. Component Extraction

For repeated patterns, extract components instead of repeating classes:

\`\`\`jsx
// Good
const Button = ({ children }) => (
  <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90">
    {children}
  </button>
);

// Instead of repeating these classes everywhere
\`\`\`

## 3. Responsive Design

Tailwind makes responsive design straightforward:

\`\`\`html
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Cards -->
</div>
\`\`\`

## 4. Use @apply Sparingly

While @apply can be useful, overusing it defeats Tailwind's purpose. Use it only for truly repeated patterns.

## 5. Dark Mode Support

Leverage Tailwind's dark mode utilities:

\`\`\`html
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
  Content
</div>
\`\`\`

## Conclusion

Tailwind CSS, when used correctly, speeds up development while maintaining clean, maintainable code. Follow these practices to get the most out of it.
    `,
    date: "2025-10-28",
    readTime: "4 min read",
    tags: ["CSS", "Tailwind CSS", "Best Practices"],
    author: {
      name: "Frontend Developer",
      role: "Web Developer",
    },
  },
  {
    id: "building-responsive-layouts",
    title: "Building Responsive Layouts That Actually Work",
    excerpt:
      "Master the art of creating responsive layouts that look great on all devices with these practical techniques.",
    content: `
# Building Responsive Layouts That Actually Work

Creating truly responsive layouts goes beyond just using media queries. Let me share techniques that have served me well across dozens of projects.

## Mobile-First Approach

Always start with mobile design:

\`\`\`css
/* Base styles for mobile */
.container {
  padding: 1rem;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: 3rem;
  }
}
\`\`\`

## CSS Grid for Modern Layouts

CSS Grid is perfect for responsive layouts:

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}
\`\`\`

This automatically adjusts the number of columns based on available space.

## Container Queries

The new container queries are game-changers:

\`\`\`css
@container (min-width: 400px) {
  .card {
    display: flex;
  }
}
\`\`\`

## Flexible Typography

Use clamp() for fluid typography:

\`\`\`css
h1 {
  font-size: clamp(2rem, 5vw, 4rem);
}
\`\`\`

## Testing Across Devices

Always test on:
- Real mobile devices (iOS and Android)
- Tablets in both orientations
- Desktop browsers at various widths
- Browser dev tools for quick checks

## Common Pitfalls to Avoid

1. Fixed heights that break on different content lengths
2. Horizontal scrolling on mobile
3. Tiny tap targets (minimum 44px)
4. Forgetting landscape orientation on mobile

## Conclusion

Responsive design is about flexibility and testing. Start mobile-first, use modern CSS features, and test thoroughly across devices.
    `,
    date: "2025-11-05",
    readTime: "6 min read",
    tags: ["CSS", "Responsive Design", "Web Development"],
    author: {
      name: "Frontend Developer",
      role: "Web Developer",
    },
  },
];
