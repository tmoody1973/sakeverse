# Building Sakécosm: 27 Hours to a Full-Stack AI Sake App

I just shipped Sakécosm for the Kiro Hackathon. It's an AI-powered sake discovery platform that translates wine knowledge into sake recommendations. The kind of tool I wish existed when I was studying for my Certified Sake Professional exam.

The vision: make sake as accessible as wine. No gatekeeping. No intimidation. Just a patient AI sommelier named Kiki who speaks both languages.

What I built in 27 hours:

→ Voice-first chat with OpenAI Realtime API (sub-200ms responses)

→ AI-generated podcast network with two-host format (TOJI and KOJI)

→ Gamified learning system with courses, quizzes, XP, and 10 badge levels

→ Interactive Japan map with 47 prefectures and AI-generated descriptions

→ Multi-layer RAG system pulling from 5 sake books, 68 brewery histories, and a 228-line scientific wine-to-sake guide

→ Rate limiting system to prevent API cost overruns

→ Complete SEO optimization with structured data and dual sitemaps

The Kiro CLI was transformative. Custom prompts like `@plan-feature` generated 14,000-word implementation plans in minutes. What would have taken 11 hours manually took 1 hour. That's 91% time savings on planning alone.

But here's what surprised me: the real power wasn't speed—it was consistency. Every feature followed the same patterns. Every integration referenced existing code. Every decision aligned with steering documents.

Hit some challenges with Gemini TTS and lamejs MP3 encoding in Node.js 22. Switched to WAV format. Files are 10x larger but 100% reliable. Sometimes the pragmatic choice beats the elegant one.

The menu scanner feature is still planned (not built). It's the feature I'm most excited about: snap a photo of a sake menu or bottle label, get instant personalized recommendations. Gemini Vision handles Japanese text. Dual mode for menus and bottles. 5 scans per day to control costs.

📺 Live demo: https://sakecosm.com

🎙️ AI podcasts: https://sakecosm.com/podcasts

📚 Learning system: https://sakecosm.com/learn

🗾 Interactive map: https://sakecosm.com/map

GitHub repo: https://github.com/tmoody1973/sakeverse

Tomorrow: implement the menu scanner, optimize podcast generation, and prepare for Product Hunt launch.

---

**Tech Stack:**
- Next.js 15 + TypeScript + Convex
- OpenAI Realtime API (voice)
- Gemini 2.5 Flash (TTS, RAG, image generation)
- Thesys C1 (dynamic UI)
- Perplexity API (live web search)
- Mapbox GL (interactive map)

**Time Saved with Kiro CLI:**
- Total dev time: ~29 hours
- Estimated manual: 94-114 hours
- Time saved: 69-75%

**Key Insight:**
80M+ Americans drink wine. Most are terrified of sake menus. The vocabulary doesn't translate. "Junmai" means nothing to someone who speaks Chardonnay.

Sakécosm bridges that gap. It's not replacing sake educators—it's making their knowledge accessible to anyone, anytime, in a language they already understand.

That's the mission. That's why I built this.
