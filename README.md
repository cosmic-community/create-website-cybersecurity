# CyberShield Security

![App Preview](https://imgix.cosmicjs.com/2c7d6960-6d4a-11f1-a7b1-a329933c1eaf-autopilot-photo-1484557052118-f32bd25b45b5-1782030076652.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, AI-friendly cybersecurity company website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Features a stunning dark-themed design, comprehensive services showcase, insights blog, and a unique **Certificate Validation System** where issued ISO 27001, PCI DSS 4.0.1, and other certifications can be verified using a unique QR code.

## Features

- 🛡️ **Modern Dark Cybersecurity Design** — Sleek, professional UI inspired by industry leaders
- 📜 **Certificate Validation System** — Validate unique certificates (ISO 27001, PCI DSS 4.0.1, etc.) via QR code and certificate ID
- 🔒 **Services Showcase** — Detailed service pages with key features and rich descriptions
- 📰 **Insights / Blog** — SEO-optimized articles with categories and author attribution
- 🤖 **AI-Friendly SEO** — Structured data (JSON-LD), meta tags, Open Graph, and article schema baked in
- ⚡ **Fully Responsive** — Optimized for desktop, tablet, and mobile
- 🎯 **Dynamic Content** — All content managed through Cosmic CMS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a379e655b2ac5cef3dfb034&clone_repository=6a379fcf5b2ac5cef3dfb0ee)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Create the Website for CyberSecurity Company and take a reference from https://www.cybercube.co/ and create the backedn CMS as well for content management and SEO which is AI friendly, Need the section where the issued unique certificates for thr ISO 27001, PCI DSS 4.0.1 and other certification which is created from the CMS can be vailidated with uniqure QR code"

### Code Generation Prompt

> Build a Next.js application for a website called "Create Website CyberSecurity". The content is managed in Cosmic CMS with the following object types: site-settings, categories, services, insights, certificates. Create a beautiful, modern, responsive design with a homepage and pages for each content type. Create the Website for CyberSecurity Company and take a reference from cybercube.co and create the backend CMS as well for content management and SEO which is AI friendly, Need the section where the issued unique certificates for the ISO 27001, PCI DSS 4.0.1 and other certification which is created from the CMS can be validated with unique QR code.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- A Cosmic account with the bucket containing your content models

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Run the development server:
   ```bash
   bun run dev
   ```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Validate a certificate by its unique ID
const { object: certificate } = await cosmic.objects
  .findOne({ type: 'certificates', 'metadata.certificate_id': certId })
  .depth(1)
```

## Cosmic CMS Integration

This application leverages the following Cosmic object types:

- **site-settings** — Global site configuration, branding, and SEO defaults
- **categories** — Insight article categories
- **services** — Cybersecurity service offerings with SEO and structured data
- **insights** — Blog/news articles with author, category, and article schema
- **certificates** — Issued certificates with unique IDs, QR validation URLs, and badges

Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Connect your repo and add environment variables in the dashboard
- **Netlify** — Configure build command `bun run build` and add env vars

Set these environment variables in your hosting platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`
<!-- README_END -->