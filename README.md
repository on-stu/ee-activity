# App Plan Activity

A Next.js classroom activity app for submitting and viewing app plans with "be going to" sentences.

## Tech Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS + shadcn/ui
- Prisma + SQLite
- lucide-react for icons

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up the database:**
   Create a `.env` file in the root directory with:
   ```
   DATABASE_URL="file:./dev.db"
   ```

3. **Run database migrations:**
   ```bash
   npx prisma migrate dev
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Submit App Plans** (`/submit`): Form to submit app plans with student name, app name, icon, color, and four "be going to" sentences
- **App Store Feed** (`/apps`): View all submitted apps in a card grid with like functionality
- **App Detail Page** (`/apps/[id]`): View full details of an app including all sentences and like count

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# ee-activity
