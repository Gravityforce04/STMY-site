
# Superteam Malaysia Website

## Overview & Features

This project serves as the digital HQ for the local Solana ecosystem, built with Next.js, Tailwind CSS, and Supabase.

### Core Pages & Functionality:
- **Landing Page (Home)**: Highlights the community mission, upcoming and past events, member spotlights, ecosystem partners, and embedded community X (Twitter) interactions.
- **Members Directory (`/members`)**: A searchable, filterable directory of local community builders detailing their skills, roles, and profiles.
- **Custom Admin CMS (`/admin`)**: A secure, authenticated Role-Based Access Control (RBAC) dashboard allowing authorized Admins to intuitively manage (add, edit, delete) Members, Events, and Partners directly from the website without database tinkering.

**Live Demo**: [https://stmysite.vercel.app/](https://stmysite.vercel.app/)  
**Figma Design**: [View on Figma](https://www.figma.com/design/JncBvwDmMsaKHThU1NEkYN/STMY-Website?node-id=0-1&t=IYV0jnUgR2wwv2FU-1)

## Tech Stack
- **Framework**: [Next.js 15](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [Supabase](https://supabase.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Gravityforce04/STMY-site.git
    cd STMY-site
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Setup:**
    Create a `.env.local` file in the root directory with your Supabase credentials:
    ```bash
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the site.

## Supabase Setup
The project relies on Supabase for the Members directory.
Refer to [supabase_setup.md](./supabase_setup.md) for the SQL scripts to create the necessary tables (`members`, `events`, `partners`).



## Customization
- **Colors**: Defined in `globals.css` using custom Tailwind CSS variables.
- **Assets**: Place images in `public/Pic` or `public/assets`.
- **Components**: Reusable UI components are in `src/components/ui`.

## Deployment
This project is optimized for deployment on [Vercel](https://vercel.com).
1.  Push your code to GitHub.
2.  Import the repository in Vercel.
3.  Add the Environment Variables (Supabase keys) in the Vercel Project Settings.
4.  Deploy!
