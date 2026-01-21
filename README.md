# Creative ML Engineer Portfolio

A production-ready personal portfolio website for a Creative ML Engineer / AI Experience Designer built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- ✨ Modern, minimal design with a "soft futuristic" aesthetic
- 🎨 Glass morphism effects and subtle gradients
- 📱 Fully responsive and accessible
- ⚡ Optimized for performance
- 🎭 Smooth animations with Framer Motion
- 🔍 Project filtering and search functionality
- 📝 Detailed case study pages

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── projects/
│   │   ├── page.tsx        # Projects listing page
│   │   └── [slug]/
│   │       └── page.tsx    # Project detail page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   └── not-found.tsx       # 404 page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   ├── ProjectCard.tsx     # Project card component
│   ├── SkillBadge.tsx      # Skill badge component
│   └── Section.tsx         # Section wrapper component
└── data/
    └── projects.ts         # Project data and types
```

## Customization

- **Projects:** Edit `data/projects.ts` to add or modify projects
- **Colors:** Customize the gradient colors in `tailwind.config.ts` and `app/globals.css`
- **Content:** Update the content in each page file
- **Social Links:** Modify social links in `components/Footer.tsx` and `app/contact/page.tsx`

## Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## License

MIT
