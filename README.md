# COERVERSE

**COLOR OUTSIDE THE LINES.**

COERVERSE is an independent, fan-made editorial website dedicated to CORTIS, exploring their music, visual identity, achievements, and creative universe.

The website combines a bold editorial design with interactive features, including music archives, YouTube analytics, and a virtual photobooth.

> **Disclaimer:** This is an unofficial fan project. COERVERSE is not affiliated with CORTIS, BIGHIT MUSIC, or HYBE.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Database:** Supabase (PostgreSQL)
- **External API:** YouTube Data API v3
- **Package Manager:** pnpm

## Features

- **Home:** Editorial landing page
- **The Cast:** CORTIS member profiles
- **The Records:** Discography and music archive
- **Trophy Room:** Awards and achievements archive
- **YouTube Analytics:** Subscribers, channel views, and video statistics
- **The Growth Story:** Historical YouTube statistics powered by Supabase
- **Most Watched / Most Loved:** YouTube video rankings
- **Watch:** Video collection
- **Photobooth:** Interactive photo experience *(in development)*
- **Connect:** Fan community and external links

## Getting Started

### 1. Prerequisites

Make sure you have installed:

- Node.js 24 LTS
- pnpm
- Git

### 2. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd COERVERSE
```

Replace `<YOUR_REPOSITORY_URL>` with the actual GitHub repository URL.

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
YOUTUBE_API_KEY=your_youtube_api_key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SECRET_KEY=your_supabase_secret_key
SNAPSHOT_CRON_SECRET=your_random_secret
```

Required configuration:

| Variable | Description |
|---|---|
| `YOUTUBE_API_KEY` | Google Cloud YouTube Data API v3 key |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server-only Supabase secret key |
| `SNAPSHOT_CRON_SECRET` | Secret for authorized snapshot requests |

**Never commit `.env.local` or expose secret keys in client-side code.**

### 5. Database Setup

Create a Supabase project and configure the `youtube_daily_stats` table.

The table stores:

- Channel ID
- Recording date
- Subscriber count
- Total channel views
- Total video count
- Fetch timestamp

Enable Row Level Security and configure database privileges for trusted server-side access.

A fresh Supabase project requires the database schema to be created before using the analytics history feature.

### 6. Start Development Server

```bash
pnpm dev
```

Open:

`http://localhost:3000`

### 7. Test API Endpoints

Available endpoints:

| Endpoint | Purpose |
|---|---|
| `/api/youtube-stats` | Current YouTube channel statistics |
| `/api/youtube-history` | Historical YouTube statistics |
| `/api/youtube-top-videos` | Video rankings |
| `/api/save-youtube-snapshot` | Protected POST endpoint for saving statistics |

The snapshot endpoint requires a valid authorization token and cannot be triggered through a normal browser GET request.

### 8. Production Build

```bash
pnpm build
pnpm start
```

For deployment, configure environment variables securely in the hosting provider's dashboard.

## Data Updates

YouTube channel statistics are retrieved using the YouTube Data API.

Historical snapshots are stored in Supabase. The growth chart uses recorded snapshots rather than invented historical values.

Daily automated updates require a separate scheduler. Until configured, snapshots must be triggered manually through the protected API endpoint.

## Project Status

**Active development.**

Some features, data sources, and integrations are still being implemented.

## Credits

COERVERSE is an independent fan-made project created for creative and educational purposes.

All third-party names, trademarks, music, videos, and images belong to their respective owners.
