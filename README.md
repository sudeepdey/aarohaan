# AAROHAAN Website

A modern, informative company website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ✨ **Modern Design**: Clean, responsive interface built with Tailwind CSS
- 📝 **Markdown Content**: Manage content with simple Markdown files
- ⚡ **Fast Performance**: Optimized with Next.js 14 App Router
- 🎯 **SEO Ready**: Built-in meta tags and Open Graph support
- 🔒 **Type Safe**: Full TypeScript support
- 🚀 **Ready for Deployment**: Configured for Vercel

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: Markdown with gray-matter
- **Markdown Processing**: Remark and Rehype
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/                  # App Router pages
│   ├── about/           # About page
│   ├── services/        # Services page
│   ├── contact/         # Contact page
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/          # React components
│   ├── Header.tsx       # Header/Navigation
│   └── Footer.tsx       # Footer
├── content/             # Markdown content
│   └── pages/           # Page content files
├── lib/                 # Utilities
│   └── markdown.ts      # Markdown processing
└── styles/              # Additional styles
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Adding Content

Content is managed through Markdown files in `src/content/`:

### Add a New Page
1. Create a new `.md` file in `src/content/pages/`
2. Create a corresponding route file in `src/app/[page]/page.tsx`
3. Use the `getMarkdownFile()` utility to load and render the content

### Markdown Format

Each markdown file should start with front matter:

```markdown
---
title: Page Title
description: Optional description
---

# Your Content

Your markdown content here...
```

## Customization

### Update Content
- Edit markdown files in `src/content/pages/`
- Update component text in `src/components/`

### Styling
- Modify Tailwind config in `tailwind.config.ts`
- Add global styles in `src/app/globals.css`

### Navigation
- Update header/footer links in `src/components/Header.tsx` and `src/components/Footer.tsx`

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically build and deploy on every push

```bash
# Or manually deploy
npm run build
npm start
```

## Environment Variables

Create a `.env.local` file for environment-specific variables:

```
NEXT_PUBLIC_SITE_URL=https://aarohaan.in
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Remark Documentation](https://github.com/remarkjs/remark)

## License

© 2024 AAROHAAN. All rights reserved.
