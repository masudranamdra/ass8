# QurbaniHat

QurbaniHat is a production-ready livestock booking platform for Qurbani. Users can browse cows and goats, sort available animals, view detailed animal profiles after authentication, submit a booking request, and manage their profile.

## Live URL

Not deployed yet. Add the Vercel URL here after deployment.

## Features

- Modern responsive landing page with hero banner, featured animals, Qurbani tips, top breeds, and care workflow section
- Public all-animals page with API-backed loading state, search, and price sorting
- Private animal details route with full livestock information and booking form
- Better Auth email/password login and registration
- Google OAuth buttons for login and sign-up
- Private profile page with name, email, and photo
- Better Auth powered profile update for name and image URL
- React Hot Toast notifications for auth, booking, loading errors, logout, and profile updates
- Animate.css entry animation and polished Tailwind/shadcn-style UI components
- Custom 404 page
- MongoDB native driver connection configured for Better Auth
- Vercel-ready environment variable setup

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- shadcn/ui-style components
- better-auth
- MongoDB native driver
- React Hot Toast
- Animate.css
- Lucide React icons

## Environment Variables

Create `.env.local` in the project root:

```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/qurbanihat
BETTER_AUTH_SECRET=replace-with-a-long-random-secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

For Vercel, set `BETTER_AUTH_URL` to your production URL.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Routes

- `/` - Home
- `/animals` - All animals
- `/animals/[id]` - Private animal details and booking
- `/login` - Login
- `/register` - Register
- `/my-profile` - Private profile
- `/update-profile` - Private profile update

## Deployment

Deploy on Vercel and add all required environment variables in the project settings. MongoDB Atlas is recommended for production.
