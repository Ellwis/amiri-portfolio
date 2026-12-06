# Mohammad Amiri — Portfolio

A personal developer portfolio built with **Next.js 15**, **React**, **TypeScript**, and **Framer Motion**. The visual theme uses a dark navy and violet palette, with smooth scrolling and scroll-triggered motion.

## Tech stack

- Next.js App Router
- React and TypeScript
- Framer Motion
- GSAP and ScrollTrigger
- Lenis smooth scrolling
- Lucide icons

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

Create an optimized build:

```bash
npm run build
npm run start
```

## Project structure

```text
src/
  app/
    page.tsx          # Portfolio content and sections
    layout.tsx        # Root layout and metadata
    globals.css       # Main visual theme and responsive styles
    motion.css        # Motion-related styles
    SmoothMotion.tsx  # Lenis and GSAP scroll integration
public/
  images/
    me.jpg            # Profile image
```

## Customization

- Update portfolio content in `src/app/page.tsx`.
- Update the visual theme in `src/app/globals.css`.
- Update motion behavior in `src/app/SmoothMotion.tsx` and `src/app/motion.css`.
- Replace the profile image at `public/images/me.jpg`.

## Notes

- The portfolio content is currently presented in English.
- Respect for reduced-motion preferences is built into the animation behavior.
