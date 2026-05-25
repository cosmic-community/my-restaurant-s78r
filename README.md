# My Restaurant

![App Preview](https://imgix.cosmicjs.com/d463d160-5877-11f1-876b-2597f2099e23-autopilot-photo-1517248135467-4c7edcad34c4-1779740711275.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern restaurant website built with Next.js 16 and Cosmic CMS, featuring menu management, multiple locations, customer reviews, and reservation information.

## Features

- 🍽️ Menu items organized by category
- 📍 Multiple location support with hours and contact info
- ⭐ Customer reviews and ratings
- 🥗 Dietary information badges (vegetarian, vegan, gluten-free, etc.)
- 📅 Reservation links per location
- 🎨 Beautiful, responsive design
- ⚡ Server-side rendering with Next.js 16
- 🔒 Type-safe with TypeScript

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a14afc3f2c683f5f2b32224&clone_repository=6a14b0edf2c683f5f2b322d7)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a restaurant website with menu items (including images, pricing, and dietary info), menu categories, locations, and customer reviews.
> 
> User instructions: A restaurant site with menu items grouped by category, hours, locations, and reservation info"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Restaurant". The content is managed in Cosmic CMS with the following object types: menu-categories, menu-items, locations, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: A restaurant site with menu items grouped by category, hours, locations, and reservation info

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic CMS** - Content management
- **Bun** - Package management

## Getting Started

### Prerequisites
- Bun installed
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch menu items with category
const response = await cosmic.objects
  .find({ type: 'menu-items' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses 4 content types: menu-categories, menu-items, locations, and reviews. Visit [Cosmic Docs](https://www.cosmicjs.com/docs) for more information.

## Deployment Options

- Vercel (recommended for Next.js)
- Netlify
- Any platform supporting Next.js

Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`

<!-- README_END -->