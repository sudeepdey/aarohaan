# AAROHAAN - Company Website Project

## Project Overview
Building a modern, informative company website for https://aarohaan.in/ using Next.js 14, Tailwind CSS, and Markdown-based content.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Content**: Markdown files
- **Deployment**: Vercel

## Setup Progress

- [x] Create copilot-instructions.md
- [ ] Scaffold Next.js project with TypeScript and Tailwind
- [ ] Install Markdown processing dependencies (gray-matter, remark, rehype)
- [ ] Create content directory structure
- [ ] Build core pages (Home, About, Services, Contact)
- [ ] Add navigation and layout components
- [ ] Configure SEO and meta tags
- [ ] Set up static generation
- [ ] Test and build
- [ ] Prepare for Vercel deployment

## Project Structure (Target)
```
aarohaan/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── contact/page.tsx
│   └── blog/[slug]/page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Navigation.tsx
│   └── ...
├── content/
│   ├── pages/
│   │   ├── about.md
│   │   ├── services.md
│   │   └── contact.md
│   └── blog/
│       └── *.md
├── lib/
│   ├── markdown.ts
│   └── posts.ts
├── public/
├── styles/
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Development Commands
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Deployment
- Deploy to Vercel with automatic Git integration
- Domain: https://aarohaan.in/
