# Mireille Umutoni — Portfolio

Production-quality personal portfolio for a full-stack software engineer. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| 3D | React Three Fiber + Three.js + Drei |
| Icons | Lucide React + inline SVGs |
| Fonts | Inter + Space Grotesk (Google Fonts) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main page (assembles all sections)
│   └── globals.css         # Global styles + CSS custom properties
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Fixed navbar with active section tracking
│   │   └── Footer.tsx      # Footer with social links
│   │
│   ├── sections/
│   │   ├── Hero.tsx        # Hero with 3D scene, typewriter, CTAs
│   │   ├── About.tsx       # Personal summary + focus cards
│   │   ├── Skills.tsx      # Skill bars + categorized tech tags
│   │   ├── Experience.tsx  # Timeline of work experience
│   │   ├── Projects.tsx    # Project cards grid
│   │   ├── Education.tsx   # Education + certifications
│   │   └── Contact.tsx     # Contact form + social links
│   │
│   ├── three/
│   │   └── HeroScene.tsx   # Three.js scene (icosahedron + particles)
│   │
│   └── ui/
│       ├── Button.tsx          # Reusable button component
│       ├── SectionWrapper.tsx  # Animated section container
│       └── SocialIcons.tsx     # GitHub + LinkedIn SVG icons
│
├── hooks/
│   ├── useMousePosition.ts  # Normalized mouse position for 3D parallax
│   └── useReducedMotion.ts  # Respects prefers-reduced-motion
│
└── lib/
    └── data.ts  # ALL portfolio content — edit here
```

---

## Customizing Content

**All text, links, and data live in one file:** `src/lib/data.ts`

### Update personal info
```ts
export const personal = {
  name: "Your Name",
  title: "Your Title",
  email: "you@email.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  resumeUrl: "/resume.pdf",  // Drop your PDF in /public/resume.pdf
};
```

### Add a project
```ts
{
  id: "my-project",
  title: "Project Name",
  description: "What it does.",
  tech: ["React", "Node.js"],
  outcome: "Measurable result",
  category: "Category Name",
  links: { github: "https://github.com/...", live: "https://..." },
}
```

### Add experience
Append to the `experience` array with the same shape as existing entries.

---

## Resume PDF

Drop your resume file at `public/resume.pdf`. The "Download Resume" button and navbar link already point to `/resume.pdf`.

---

## Contact Form

The form UI is complete. To receive emails, wire up a backend in `src/components/sections/Contact.tsx` inside the `submitForm` function.

**Recommended: Resend**
1. `npm install resend`
2. Create `src/app/api/contact/route.ts`
3. Call `resend.emails.send(...)` with the form data
4. Set `RESEND_API_KEY` in your `.env.local`

**Alternative: Formspree**
Change the fetch URL in `submitForm` to your Formspree endpoint — no backend needed.

---

## Deployment

**Vercel (one command):**
```bash
npx vercel
```

**Other Node.js platforms:** Requires Node 18+. `npm run build && npm start`.

---

## Performance

- 3D scene uses `dpr={[1, 1.5]}` and `performance={{ min: 0.5 }}` to auto-throttle
- `prefers-reduced-motion` users see a static gradient — no 3D, no typewriter
- `deviceMemory < 4GB` devices skip 3D rendering
- Section animations fire once on scroll (`once: true`)

---

## Suggested Future Improvements

- Wire up contact form to Resend + React Email templates
- Add Open Graph image via `next/og`
- Add a `/blog` route with MDX-powered posts
- Light/dark mode toggle
- Project detail pages with case study write-ups
- Vercel Analytics or Plausible
- Cursor follower effect on the 3D hero area
