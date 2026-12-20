
# Premium Real Estate Experience

A premium, immersive real-estate website built with React, JavaScript, Vite, Tailwind CSS, motion design, and interactive 3D experiences.

> **Project Status:** Planning & Foundation Phase  
> **Important:** This is a completely separate project. The existing **Asmi Garden City** project must remain unchanged.

---

# 1. Project Vision

Our goal is to build an international-standard premium real estate website that combines:

- Cinematic architectural presentation
- Refined luxury visual design
- Interactive property and project showcases
- Immersive 3D experiences
- Smooth and purposeful animations
- Responsive user interfaces
- Modern navigation and user experience
- Performance-focused development

The website should feel premium without becoming visually crowded.

Every animation, color, and interactive element must serve a clear purpose.

---

# 2. Design Direction

We will combine four complementary design concepts.

## 2.1 Midnight Luxury

- Dark-first interface
- Cinematic architectural imagery
- Strong visual hierarchy
- Elegant typography
- Minimal visual distractions

## 2.2 Forest Elegance

- Deep forest-green surfaces
- Natural colors and textures
- Sophisticated lifestyle presentation
- Elegant architectural photography

## 2.3 Graphite & Copper

- Graphite and charcoal surfaces
- Selective copper or metallic accents
- Premium details
- Refined component styling

## 2.4 Editorial Minimalism

- Warm ivory and neutral backgrounds
- Generous whitespace
- Magazine-inspired layouts
- Clean typography
- Structured content presentation

### Final Design Direction

Our final visual direction will be:

**Dark-First Luxury + Forest Elegance + Graphite & Copper + Editorial Minimalism**

All four concepts must work together through a consistent design system.

### Design Rules

- Avoid excessive gradients.
- Avoid random accent colors.
- Avoid unnecessary glass effects.
- Avoid distracting animations.
- Maintain consistent spacing and typography.
- Prioritize readability and usability.
- Maintain visual consistency across all pages.

---

# 3. Technology Stack

The project will use JavaScript throughout.

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tooling |
| JavaScript | Application logic |
| Tailwind CSS 4 | Styling |
| Framer Motion | UI animations |
| GSAP | Advanced animations |
| GSAP ScrollTrigger | Scroll-based animations |
| Three.js | 3D rendering |
| React Three Fiber | Three.js integration with React |
| Drei | React Three Fiber helpers |
| React Router | Application routing |
| Swiper | Sliders and carousels |
| Formik | Form management |
| Yup | Form validation |
| Lucide React | Icons |

### Important Technology Rules

- JavaScript only.
- No TypeScript.
- No `.ts` or `.tsx` files.
- Avoid unnecessary dependencies.
- Use libraries only when their functionality is required.
- Avoid using multiple animation libraries for the same purpose.

---

# 4. Planned Website Pages

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Brand introduction and featured content |
| Properties | `/properties` | Browse available properties |
| Property Details | `/properties/:id` | Individual property information |
| Projects | `/projects` | Explore development projects |
| Project Details | `/projects/:slug` | Individual project presentation |
| About | `/about` | Company information and brand story |
| Contact | `/contact` | Contact details and inquiry form |

Additional pages can be introduced when required.

**Important:** Every visible navigation link must lead to a functional destination.

---

# 5. Homepage Structure

The homepage will contain the following sections.

## 5.1 Cinematic Hero

- Full-screen architectural imagery or video
- Premium headline
- Supporting description
- Primary and secondary CTA buttons
- Responsive navigation
- Smooth entrance animations

## 5.2 Interactive 3D Experience

- Three-dimensional property showcase
- Interactive camera movement
- 3D property visualization
- Loading states
- Fallback image for unsupported devices

## 5.3 Featured Properties

- Premium property cards
- Property images
- Location and pricing information
- Property categories
- Details navigation

## 5.4 Lifestyle & Architecture

- Architectural photography
- Luxury interior presentation
- Lifestyle storytelling
- Editorial layouts

## 5.5 Premium Projects

- Featured development projects
- Project highlights
- Project status
- Location information
- Project details navigation

## 5.6 Brand Story & Trust

- Company introduction
- Brand philosophy
- Achievements and statistics
- Customer trust and credibility

## 5.7 Contact & Footer

- Contact information
- Inquiry CTA
- Social media links
- Useful navigation
- Newsletter section if required

---

# 6. Project Folder Structure

Proposed project architecture:

```text
premium-real-estate/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── models/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── hero/
│   │   ├── properties/
│   │   ├── projects/
│   │   ├── animations/
│   │   └── three/
│   │
│   ├── data/
│   │
│   ├── hooks/
│   │
│   ├── layouts/
│   │
│   ├── pages/
│   │
│   ├── routes/
│   │
│   ├── utils/
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
└── README.md
```

This is the proposed structure. Create folders when their features are implemented rather than creating unnecessary empty folders.

---

# 7. Development Roadmap

## Phase 1 — Foundation & Design System

- [ ] Create a separate project directory.
- [ ] Initialize React + Vite using JavaScript.
- [ ] Install required dependencies.
- [ ] Configure Tailwind CSS 4.
- [ ] Configure project structure.
- [ ] Establish the color palette.
- [ ] Establish typography.
- [ ] Define spacing and layout tokens.
- [ ] Define border radius and shadow systems.
- [ ] Create reusable buttons.
- [ ] Create reusable containers.
- [ ] Create basic reusable UI components.
- [ ] Establish responsive layout foundations.

**Deliverable:** A running application with a consistent design system.

## Phase 2 — Navigation & Hero

- [ ] Build responsive navbar.
- [ ] Build desktop navigation.
- [ ] Build mobile navigation.
- [ ] Implement navigation interactions.
- [ ] Build cinematic hero section.
- [ ] Add architectural imagery or video.
- [ ] Add headline and CTA buttons.
- [ ] Add entrance animations.
- [ ] Test responsive behavior.

**Deliverable:** A polished first-screen experience.

## Phase 3 — Interactive 3D Experience

- [ ] Configure Three.js.
- [ ] Configure React Three Fiber.
- [ ] Integrate Drei helpers.
- [ ] Select and optimize 3D assets.
- [ ] Build the 3D property showcase.
- [ ] Implement camera controls.
- [ ] Add interaction behavior.
- [ ] Add loading states.
- [ ] Add fallback images.
- [ ] Optimize mobile performance.

**Deliverable:** A performant interactive 3D showcase.

## Phase 4 — Properties & Projects

- [ ] Establish property data structure.
- [ ] Build reusable property cards.
- [ ] Build properties listing page.
- [ ] Build property details page.
- [ ] Implement property filtering if required.
- [ ] Build project cards.
- [ ] Build projects listing page.
- [ ] Build project details pages.
- [ ] Verify all navigation links.

**Deliverable:** Complete property and project browsing experiences.

## Phase 5 — Brand Experience

- [ ] Build lifestyle sections.
- [ ] Build architecture showcase.
- [ ] Build company story section.
- [ ] Add achievements and statistics.
- [ ] Build trust-focused content.
- [ ] Build contact section.
- [ ] Build inquiry form.
- [ ] Complete footer.

**Deliverable:** A complete brand-focused website.

## Phase 6 — Final Polish & Deployment

- [ ] Optimize responsive layouts.
- [ ] Optimize images and media.
- [ ] Optimize 3D assets.
- [ ] Refine animations.
- [ ] Implement accessibility improvements.
- [ ] Support reduced-motion preferences.
- [ ] Test all routes.
- [ ] Test all buttons and links.
- [ ] Resolve console errors and warnings.
- [ ] Run production build.
- [ ] Configure deployment.
- [ ] Verify production website.

**Deliverable:** A production-ready premium real estate website.

---

# 8. Coding Standards & Development Rules

These rules must be followed throughout the project.

## 8.1 JavaScript Only

- Use `.js` and `.jsx`.
- Do not use TypeScript.
- Do not introduce `.ts` or `.tsx` files.

## 8.2 Incremental Development

- Implement one feature at a time.
- Complete and verify the current feature before moving forward.
- Avoid large unnecessary changes.

## 8.3 Inspect Before Editing

- Inspect existing files before modifying them.
- Understand component dependencies.
- Preserve working functionality.
- Avoid unnecessary renaming or restructuring.

## 8.4 Reusable Components

- Create reusable components where appropriate.
- Avoid unnecessary duplication.
- Keep components focused and maintainable.

## 8.5 Safe Data Access

Use optional chaining and nullish coalescing when data may be missing.

Example:

```jsx
const propertyName = property?.name ?? "Property";
```

## 8.6 Error Handling

Use appropriate error handling for asynchronous operations.

```jsx
try {
  // Async operation
} catch (error) {
  console.error(error);
} finally {
  // Cleanup if required
}
```

## 8.7 Responsive Development

Every component must be considered for:

- Mobile
- Tablet
- Desktop
- Large desktop screens

## 8.8 Functional Navigation

- Every link must work.
- Every button must perform its intended action.
- Avoid placeholder navigation.
- Avoid dead-end user journeys.

## 8.9 Performance

- Lazy-load heavy components.
- Optimize images.
- Optimize 3D models.
- Avoid unnecessary re-renders.
- Avoid excessive animations.

## 8.10 Design Consistency

- Use shared design tokens.
- Maintain consistent spacing.
- Maintain consistent typography.
- Reuse component variants.
- Avoid random styling decisions.

---

# 9. Design System Guidelines

Establish the design system before building the complete homepage.

## 9.1 Initial Color Palette

| Color Token | Hex Value | Usage |
|---|---|---|
| Midnight | `#101418` | Main dark background |
| Graphite | `#20272A` | Elevated dark surfaces |
| Forest | `#183D32` | Secondary brand surface |
| Copper | `#B98255` | Accent color |
| Warm Ivory | `#F4F0E8` | Light section background |
| Soft White | `#FCFBF8` | Cards and light surfaces |
| Muted Text | `#A8AAA6` | Secondary dark-theme text |

These are initial design values and can be refined during implementation.

## 9.2 Typography

Use two complementary font families:

- Elegant display serif for selected headings.
- Modern sans-serif for body text, navigation, and controls.

Typography rules:

- Maintain a clear heading hierarchy.
- Use consistent font weights.
- Maintain readable line heights.
- Avoid excessive font-family variations.

## 9.3 Spacing & Layout

Define reusable tokens for:

- Section spacing
- Container widths
- Grid gaps
- Component padding
- Border radius
- Shadows
- Responsive breakpoints

---

# 10. Animation & Performance Guidelines

## Animation

- Use Framer Motion for component-level interactions.
- Use GSAP for advanced timelines and scroll choreography.
- Avoid duplicating animation responsibilities.
- Prefer transform and opacity animations.
- Avoid excessive scroll hijacking.
- Respect `prefers-reduced-motion`.

## Performance

- Lazy-load heavy 3D sections.
- Optimize image dimensions and formats.
- Use appropriate image loading strategies.
- Provide static fallbacks for 3D content.
- Avoid unnecessary JavaScript execution.
- Test on mobile and slower connections.

---

# 11. Quality Checklist

Before considering any feature complete:

- [ ] Feature works correctly.
- [ ] Layout is responsive.
- [ ] All buttons work.
- [ ] All links work.
- [ ] Loading states are handled.
- [ ] Empty states are handled where relevant.
- [ ] Errors do not break the page.
- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Text has sufficient contrast.
- [ ] Images have meaningful alt text.
- [ ] No unnecessary console errors remain.
- [ ] Existing functionality has not been broken.

---

# 12. Git & Project Separation

This project must remain completely independent from **Asmi Garden City**.

Rules:

- Create a new project directory.
- Initialize a separate Git repository.
- Create a separate GitHub repository.
- Configure a separate deployment project.
- Do not modify the existing Asmi Garden City source code.
- Do not accidentally share project configuration.
- Reuse only ideas or implementation patterns when appropriate.

---

# 13. Development Workflow

For every development task, follow this process:

1. Identify the current development phase.
2. Confirm the feature to implement.
3. Inspect relevant existing files.
4. Plan the component structure.
5. Implement the feature incrementally.
6. Provide complete code for created or replaced files.
7. Explain the location of each file.
8. Explain how to run and test the implementation.
9. Fix issues before proceeding.
10. Update this README when the project plan or completed milestones change.

### Important Working Instructions

- Do not skip development phases.
- Do not provide incomplete implementations when complete code is requested.
- Do not rewrite unrelated components.
- Do not invent project information.
- Do not introduce unnecessary dependencies.
- Keep the code clean, reusable, and maintainable.
- Explain the purpose of important implementation decisions.

---

# 14. Current Starting Point

**Current Phase: Phase 1 — Foundation & Design System**

Our immediate implementation tasks:

1. Create the new project directory.
2. Initialize React + Vite with JavaScript.
3. Install the planned dependencies.
4. Configure Tailwind CSS 4.
5. Establish the project architecture.
6. Create the initial design tokens.
7. Build the reusable UI foundation.

The existing **Asmi Garden City** project will remain untouched.

---

**Project Goal:** Build a premium, immersive, responsive, and performance-focused real estate experience with a consistent design system and professional engineering practices.
