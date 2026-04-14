# FitApp — Landing Page

A modern, dark-mode landing page for a personal trainer client management app. Built with Next.js 16, Tailwind CSS, and Supabase.

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Deployment:** Vercel
- **Language:** TypeScript

## 📁 Project Structure

```
fitapp/
├── src/
│   ├── app/
│   │   ├── globals.css      # Custom dark theme + animations
│   │   ├── layout.tsx       # Root layout with SEO metadata
│   │   └── page.tsx         # Main landing page
│   ├── components/
│   │   ├── Navbar.tsx       # Fixed navigation
│   │   ├── WaitlistForm.tsx # Email capture with Supabase
│   │   ├── FeatureCard.tsx  # Feature grid cards
│   │   └── Icons.tsx        # SVG icon components
│   └── lib/
│       └── supabase.ts      # Supabase client config
├── supabase/
│   └── migrations/
│       └── 001_create_waitlist.sql  # Database schema
├── .env.local.example       # Environment variables template
└── package.json
```

## 🛠️ Setup Instructions

### 1. Clone and Install

```bash
cd fitapp
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once created, go to **SQL Editor** and run the migration:

```sql
-- Copy contents from supabase/migrations/001_create_waitlist.sql
```

3. Go to **Settings > API** and copy:
   - Project URL
   - `anon` public key

### 3. Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Deploy to Vercel

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/fitapp.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and import your repo

3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Deploy!

## 🎨 Customization

### Change App Name

1. Update `src/components/Navbar.tsx` - logo text
2. Update `src/app/page.tsx` - footer logo
3. Update `src/app/layout.tsx` - metadata title/description

### Change Colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --accent: #00ff87;        /* Main accent (green) */
  --accent-dim: #00cc6a;    /* Hover state */
  --bg-primary: #0a0a0a;    /* Main background */
  --bg-secondary: #111111;  /* Section backgrounds */
  --bg-card: #161616;       /* Card backgrounds */
}
```

### Change Fonts

1. Update Google Fonts import in `globals.css`
2. Update `.font-display` class for headlines
3. Update `body` font-family for body text

## 📊 Viewing Waitlist Signups

Option 1: **Supabase Dashboard**
- Go to your Supabase project > Table Editor > `waitlist`

Option 2: **SQL Query**
```sql
SELECT * FROM waitlist ORDER BY signed_up_at DESC;
```

Option 3: **Build an Admin Dashboard** (future enhancement)

## 🔒 Security Notes

- Row Level Security (RLS) is enabled on the waitlist table
- Anonymous users can only INSERT (sign up)
- Only authenticated users can SELECT (view signups)
- For admin access, create a Supabase user and authenticate

## 📱 Features

- ✅ Responsive design (mobile-first)
- ✅ Dark mode with neon accent
- ✅ Animated hero section
- ✅ Email capture with validation
- ✅ Duplicate email handling
- ✅ Loading states
- ✅ Success/error feedback
- ✅ SEO metadata
- ✅ Scroll animations

## 🗺️ Roadmap

- [ ] Add admin dashboard for viewing signups
- [ ] Email confirmation with Resend/SendGrid
- [ ] Analytics integration (Plausible/Posthog)
- [ ] A/B testing for conversion optimization
- [ ] Build actual MVP features

## 📄 License

MIT — feel free to use this for your own projects!
