
# Superteam Malaysia Website

The official website for Superteam Malaysia, built with Next.js, Tailwind CSS, and Supabase.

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
- **Colors**: Defined in `tailwind.config.ts` under `theme.extend.colors`.
- **Assets**: Place images in `public/Pic` or `public/assets`.
- **Components**: Reusable UI components are in `src/components/ui`.

## Deployment
This project is optimized for deployment on [Vercel](https://vercel.com).
1.  Push your code to GitHub.
2.  Import the repository in Vercel.
3.  Add the Environment Variables (Supabase keys) in the Vercel Project Settings.
4.  Deploy!
