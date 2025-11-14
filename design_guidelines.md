# Portfolio Design Guidelines for Frontend Developer

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern developer portfolios (Awwwards, Dribbble featured portfolios) with emphasis on clean layouts and strong project showcases. Balancing professional polish with approachable, personality-driven design suitable for a developer with 2 years of experience.

## Core Design Elements

### Typography
- **Primary Font**: Inter or DM Sans (clean, modern sans-serif) from Google Fonts
- **Headings**: Bold weight (700), large scale (text-4xl to text-6xl for hero)
- **Body**: Regular weight (400), comfortable reading size (text-base to text-lg)
- **Code/Tech Tags**: Mono font (JetBrains Mono or Fira Code) at text-sm

### Layout System
**Tailwind Spacing**: Use units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 md:py-24
- Component gaps: gap-6 to gap-12
- Container: max-w-6xl mx-auto px-6

### Component Library

**Navigation**
- Fixed header with backdrop blur on scroll
- Logo/name on left, navigation links center/right (About, Skills, Projects, Contact)
- Hamburger menu for mobile with full-screen overlay

**Hero Section**
- Full viewport height (min-h-screen) with gradient background
- Large heading with name and "Frontend Developer" title
- 2-3 line introduction highlighting expertise
- Two CTAs: "View Projects" (primary) and "Download CV" (secondary)
- Animated scroll indicator at bottom
- Subtle floating geometric shapes as background decoration

**Skills Section**
- Grid layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- Skill cards with technology icon/logo, name, and proficiency indicator
- Group by category: Frontend, Backend, Tools (9-12 total skills displayed)
- Glassmorphism card effect with subtle borders

**Projects Showcase**
- 4-6 project cards in alternating layouts (image left/right)
- Each card: Large project image, title, description (2-3 lines), tech stack tags, "View Project" + "GitHub" links
- Hover effects: image zoom, card lift
- Use actual project screenshots or high-quality placeholders

**About Section**
- Two-column layout: Professional headshot on left, story on right
- Timeline component showing: 2021 Intermediate (ICS) → Frontend Development Course → Current role
- Highlight 2 years experience, WordPress expertise, full-stack capabilities
- Personal touch: Brief mention of interests/work approach

**Contact Section**
- Centered layout with prominent email and social links (GitHub, LinkedIn)
- Contact form with name, email, message fields
- Social icons with hover animations
- Footer with copyright and "Built with Next.js & Tailwind CSS"

## Images

**Hero Background**
- Abstract gradient mesh or geometric pattern (not a photo)
- Subtle, non-distracting, supports text readability

**Project Screenshots** (4-6 images needed)
- High-quality mockups showing websites/apps built
- Desktop and mobile views where applicable
- If real projects unavailable, use polished placeholder designs representing: e-commerce site, dashboard, landing page, blog

**Profile Photo**
- Professional but approachable headshot for About section
- Circular crop, 300x300px minimum
- Well-lit, neutral background

## Interactions
- Smooth scroll between sections
- Fade-in animations on scroll for cards/sections (using Intersection Observer)
- Hover states: cards lift slightly (translate-y-2), buttons darken/lighten
- Navigation link underline animation on hover
- Parallax effect on hero section (very subtle)

## Accessibility
- High contrast text (dark on light backgrounds)
- Focus indicators on all interactive elements
- Semantic HTML structure (header, nav, main, section, footer)
- Alt text for all images
- Skip to main content link

This portfolio emphasizes clean professionalism while showcasing technical skills through well-organized sections and strong project presentation. The design balances visual appeal with usability, perfect for a developing frontend developer to attract opportunities.