# Project Structure

## Directory Layout
```
sakecosm/
├── app/
│   ├── page.tsx                  # Home (landing or dashboard)
│   ├── layout.tsx                # Root layout with providers
│   ├── globals.css               # RetroUI styles
│   ├── kiki/page.tsx             # Voice chat interface
│   ├── library/                  # Saved sake library
│   ├── discover/                 # Sake catalog browser
│   ├── map/                      # Interactive Japan map
│   │   ├── page.tsx
│   │   └── MapContent.tsx
│   ├── learn/                    # Learning system
│   │   ├── page.tsx              # Course catalog
│   │   └── [slug]/               # Course detail + chapters
│   ├── podcasts/                 # Public podcast pages
│   │   ├── page.tsx              # Podcast hub
│   │   ├── [series]/             # Series detail page
│   │   │   └── page.tsx
│   │   └── [series]/[episodeId]/ # Episode player
│   │       └── page.tsx
│   ├── admin/                    # Admin dashboard
│   │   ├── page.tsx              # Admin hub
│   │   ├── learn/                # Course generator
│   │   └── podcasts/             # Podcast generator
│   │       ├── page.tsx          # Dashboard
│   │       ├── generate/         # Topic selection
│   │       └── episodes/         # Preview/publish
│   │           └── [id]/         # Episode detail with cancel
│   ├── settings/                 # User preferences
│   ├── onboarding/               # 4-step flow
│   ├── sign-in/[[...sign-in]]/   # Clerk auth
│   ├── sign-up/[[...sign-up]]/
│   └── api/
│       ├── c1/chat/              # Thesys C1 endpoint
│       ├── voice/                # Voice tool routes
│       └── webhooks/clerk/       # User sync
├── components/
│   ├── ui/                       # RetroUI components
│   ├── voice/                    # Chat components (KikiChat with disconnect fix)
│   ├── audio/                    # GlobalAudioPlayer with react-h5-audio-player
│   ├── map/                      # JapanMap, PrefecturePanel
│   ├── landing/                  # Marketing page
│   ├── onboarding/               # Onboarding flow
│   ├── dashboard/                # Dashboard widgets
│   └── layout/                   # Header, BottomNav
├── convex/
│   ├── schema.ts                 # All tables
│   ├── sake.ts                   # Product queries
│   ├── embeddings.ts             # Vector search
│   ├── wineToSake.ts             # Wine RAG
│   ├── foodPairing.ts            # Food RAG
│   ├── geminiRAG.ts              # PDF search
│   ├── perplexityAPI.ts          # Web search
│   ├── map.ts                    # Prefecture queries
│   ├── recommendations.ts        # Personalized recs
│   ├── gamification.ts           # XP, levels
│   ├── rateLimit.ts              # Cost control rate limiting
│   ├── learn/                    # Learning system
│   │   ├── courses.ts
│   │   ├── progress.ts
│   │   ├── quizzes.ts
│   │   ├── generation.ts         # Perplexity course gen
│   │   └── seed.ts
│   ├── podcastTopics.ts          # Topic management
│   ├── podcastEpisodes.ts        # Episode CRUD + cancel + isCancelled query
│   ├── podcastGeneration.ts      # Script generation (3-5 min, Sakécosm branding)
│   ├── podcastTTS.ts             # Multi-voice TTS + WAV (not MP3)
│   ├── podcastRAG.ts             # Gemini File API
│   ├── userLibrary.ts
│   ├── users.ts
│   └── sakeBreweries.ts
├── hooks/
│   ├── useVoiceChat.ts           # OpenAI Realtime with clean disconnect
│   ├── useVoiceToC1.ts           # Voice-to-C1 bridge
│   └── useRateLimit.ts           # Rate limit React hook
├── lib/
│   ├── convex.tsx                # Providers
│   └── thesys/                   # C1 client
├── scripts/
│   └── upload-to-gemini.mjs      # RAG file upload
├── public/
│   ├── badges/                   # 10 level badge images
│   ├── kiki-avatar2.png          # Kiki character avatar
│   ├── sake-stories.jpg          # Podcast show thumbnail
│   ├── pairing-lab.jpg           # Podcast show thumbnail
│   ├── the-bridge.jpg            # Podcast show thumbnail
│   ├── brewing-secrets.jpg       # Podcast show thumbnail
│   ├── robots.txt                # SEO crawler rules
│   ├── sitemap.xml               # Static XML sitemap
│   └── japan-prefectures.geojson
├── components/
│   ├── seo/                      # SEO components
│   │   └── StructuredData.tsx    # JSON-LD schemas
│   └── RateLimitDisplay.tsx      # Rate limit UI component
├── research/
│   └── wine_to_sake_guide.md     # 228-line scientific wine-to-sake guide
├── docs/
│   ├── rate-limiting.md          # Rate limiting documentation
│   └── gemini-rag-wine-guide.md  # Wine-to-sake RAG integration guide
└── .kiro/
    ├── steering/                 # product.md, tech.md, structure.md
    ├── prompts/                  # Custom dev prompts (seo-optimize.md)
    └── plans/                    # Implementation plans
        └── menu-scanner-feature.md  # Menu/bottle scanner plan (14,000+ words)
```

## Key Files
- `convex/schema.ts`: All database tables
- `convex/geminiRAG.ts`: Gemini File API with focus areas (wine_matching, brewery_history, general)
- `convex/podcastRAG.ts`: Multi-file RAG with context-aware queries
- `convex/podcastGeneration.ts`: Auto-detects focus area (The Bridge = wine_matching)
- `convex/rateLimit.ts`: Cost control rate limiting system
- `app/sitemap.ts`: Dynamic sitemap generation
- `components/seo/StructuredData.tsx`: JSON-LD schemas for rich snippets
- `components/RateLimitDisplay.tsx`: Rate limit UI component
- `convex/gamification.ts`: XP and level system
- `convex/map.ts`: Prefecture descriptions with caching
- `convex/pairingTips.ts`: Enhanced expert tips with structured prompts
- `components/voice/KikiChat.tsx`: Voice chat with clean audio disconnect
- `components/audio/GlobalAudioPlayer.tsx`: react-h5-audio-player integration
- `hooks/useRateLimit.ts`: Rate limit React hook
- `app/admin/page.tsx`: Central admin dashboard
- `app/HomeContent.tsx`: Dashboard with Silkscreen pixel font stats, Kiki avatar
- `app/layout.tsx`: Root layout with all font imports (Inter, Space Grotesk, Noto Sans JP, Silkscreen)
- `docs/rate-limiting.md`: Complete rate limiting documentation
- `docs/gemini-rag-wine-guide.md`: Wine-to-sake RAG integration guide
- `research/wine_to_sake_guide.md`: 228-line scientific wine-to-sake guide

## Configuration
- `next.config.js`: `serverExternalPackages: ['convex']`
- `tailwind.config.js`: RetroUI + cherry blossom theme, Silkscreen pixel font
- `.npmrc`: `legacy-peer-deps=true`
- Convex env: OPENAI_API_KEY, GEMINI_API_KEY, PERPLEXITY_API_KEY, GEMINI_FILE_URIS (comma-separated)
