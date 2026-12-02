
# Hariom Kashyap — Developer Portfolio

A personal developer portfolio built to showcase my projects, technical skills, experience, and journey as a frontend developer.

🌐 **Live Website:** [omkashyap.vercel.app](https://omkashyap.vercel.app)

## Overview

This portfolio serves as a central place to explore my work, learn about my technical background, and get in touch with me.

Built with modern web technologies, it focuses on responsive design, smooth interactions, performance, accessibility, and maintainable code.

## Features

- **Personal Introduction** — Information about me, my background, and technical interests.
- **Projects Showcase** — A collection of projects with their descriptions and source code.
- **Technical Skills** — Technologies and tools I work with.
- **GitHub Activity** — GitHub contribution activity visualization.
- **Resume Viewer** — Integrated PDF viewer with document navigation and viewing controls.
- **Contact Form** — A functional contact form with server-side validation and email notifications.
- **Responsive Design** — Optimized layouts for desktop, tablet, and mobile devices.
- **Theme Support** — Light and dark theme switching.
- **Animations** — Smooth transitions, scroll-based animations, and interactive UI elements.
- **SEO Optimization** — Metadata, sitemap, robots.txt, and other search engine optimization essentials.

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16, React 19 |
| Language | TypeScript, JavaScript |
| Styling | Tailwind CSS 4 |
| UI Components | shadcn/ui, Base UI |
| Animations | Motion |
| Forms | React Hook Form, Zod |
| Backend & Database | Supabase |
| Email Service | Nodemailer, Google OAuth |
| PDF Viewer | EmbedPDF, pdf-lib |
| Theme Management | next-themes |
| Testing | Jest, React Testing Library |
| Code Quality | ESLint, Prettier, Husky |
| Package Manager | Bun |

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Bun](https://bun.sh/)
- [Git](https://git-scm.com/)
- Node.js (required by the development environment)

### 1. Clone the Repository

```bash
git clone https://github.com/omkashyap28/portfolio.git
```

### 2. Navigate to the Project

```bash
cd portfolio
```

### 3. Install Dependencies

```bash
bun install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory using `.example.env` as a reference.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

GITHUB_TOKEN=

SMTP_USER=
SMTP_GOOGLE_CLIENT_ID=
GOOGLE_REDIRECT_URI=
SMTP_GOOGLE_CLIENT_SECRET=
SMTP_GOOGLE_CLIENT_REFRESH_TOKEN=

EMAIL_FROM=
CONTACT_EMAIL=
```

Configure the required Supabase credentials, GitHub token, and Google OAuth credentials for the email functionality.

**Important:** Never expose private credentials or commit your `.env.local` file to version control.

### 5. Start the Development Server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `bun dev` | Starts the development server |
| `bun build` | Creates a production build |
| `bun start` | Starts the production server |
| `bun lint` | Runs ESLint |
| `bun typecheck` | Checks TypeScript types |
| `bun test` | Runs the test suite |
| `bun format` | Formats TypeScript and TSX files using Prettier |

## Project Structure

```text
portfolio/
├── app/                # Next.js App Router and pages
├── components/         # Reusable UI components
├── constants/          # Application constants
├── hooks/              # Custom React hooks
├── lib/                # Shared libraries and configurations
├── public/             # Static assets
├── schema/             # Validation schemas
├── types/              # TypeScript definitions
├── utils/              # Utility functions
├── __test__/           # Test files
├── .example.env        # Environment variable template
├── next.config.ts      # Next.js configuration
├── package.json        # Dependencies and scripts
└── README.md
```

## Deployment

The application is deployed on [Vercel](https://vercel.com/).

To deploy your own instance:

1. Fork or clone this repository.
2. Import the repository into Vercel.
3. Configure the required environment variables in your Vercel project settings.
4. Deploy the application.

## Connect With Me

- **Portfolio:** [omkashyap.vercel.app](https://omkashyap.vercel.app)
- **GitHub:** [@omkashyap28](https://github.com/omkashyap28)
- **LinkedIn:** [Hariom Kashyap](https://www.linkedin.com/in/omkashyap28/)

---

If you have any questions, suggestions, or collaboration opportunities, feel free to connect with me.

**Thanks for visiting!**
