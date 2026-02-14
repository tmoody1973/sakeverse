# Sakeverse (Sakécosm) — Code Quality Analysis Report

**Date:** 2026-02-14
**Codebase:** ~132 source files, ~9,300 lines of code
**Stack:** Next.js 15 / React 19 / TypeScript / Convex / Clerk / OpenAI / Gemini / Tailwind CSS

---

## Overall Score: 5.5 / 10

This is a hackathon-built prototype (~27 hours of development) that demonstrates impressive feature breadth but carries significant technical debt. It is functional for demo purposes but would require substantial hardening before production use.

---

## 1. Architecture & Project Structure — 7/10

**Strengths:**
- Clean separation between frontend (`app/`, `components/`), backend (`convex/`), hooks (`hooks/`), and utilities (`lib/`)
- Proper use of Next.js App Router with page/content component separation (e.g., `page.tsx` wraps `DiscoverContent.tsx`)
- Convex schema is well-structured with appropriate indexes and vector search configuration (`convex/schema.ts`)
- Good use of co-located route groups (`app/admin/`, `app/learn/[slug]/[chapter]/`)

**Weaknesses:**
- Legacy table `userProgress` kept "for compatibility" alongside the newer `userCourseProgress` — dead schema that adds confusion (`convex/schema.ts:322-336`)
- Duplicate user creation functions: `createUser`, `upsertUser`, and `saveUserPreferences` all create users with slightly different defaults (`convex/users.ts:5-54`, `convex/users.ts:264-311`, `convex/users.ts:182-248`)
- Script files exist in both `.js` and `.ts` versions (e.g., `scripts/importTippsy.js` and `scripts/importTippsy.ts`)
- No clear separation between admin-only and public Convex functions — `listAllUsers` and `fixAllLevels` are exposed as public queries/mutations without auth guards (`convex/gamification.ts:119-147`)

---

## 2. Security — 3/10 (Critical)

This is the most concerning area of the codebase.

### Critical Issues:

1. **Hardcoded Mapbox API token in source code** (`components/map/JapanMap.tsx:17`):
   ```typescript
   const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || "pk.eyJ1Ij..."  // REDACTED
   ```
   This token is committed to the repository and visible to anyone with repo access.

2. **OpenAI API key exposed to the client** (`hooks/useVoiceChat.ts:79`, `hooks/useVoiceToC1.ts:35`, `components/voice/KikiChat.tsx:183`):
   ```typescript
   const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY
   ```
   `NEXT_PUBLIC_` prefix means this key is bundled into client-side JavaScript and visible in the browser. OpenAI API keys should never be exposed client-side. This allows anyone to use your OpenAI account for arbitrary API calls.

3. **Convex URL hardcoded as fallback** (`scripts/import-podcast-topics.ts:9`):
   ```typescript
   const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL || "https://loyal-orca-30.convex.cloud"
   ```

4. **No authentication on admin Convex functions** — Functions like `listAllUsers`, `fixAllLevels`, `clearData`, and `fixContent` have no auth checks, meaning any user can call them (`convex/gamification.ts:119-147`).

5. **API key passed as URL query parameter** (`convex/podcastGeneration.ts:239`, `convex/podcastTTS.ts:135`):
   ```typescript
   `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`
   ```
   API keys in URLs can appear in server logs, browser history, and CDN logs. Using the `Authorization` header is more secure.

6. **Google verification placeholder committed** (`app/layout.tsx:122`):
   ```typescript
   google: "your-google-verification-code",
   ```

### Moderate Issues:

7. **Voice API routes are public** (`middleware.ts:8`): `/api/voice(.*)` and `/api/c1/chat(.*)` are public routes with no authentication, which means unauthenticated users can consume AI API credits.

8. **Non-null assertions (`!`) on env vars** throughout the codebase (e.g., `lib/convex.tsx:8`, `lib/posthog.ts:5`) — will throw cryptic runtime errors if env vars are missing.

---

## 3. TypeScript & Type Safety — 4/10

### Pervasive use of `any`:
- **47 occurrences of `: any`** across 24 files
- Key backend functions use `any` for critical parameters:
  - `convex/podcastGeneration.ts:72`: `async function gatherResearch(ctx: any, topic: any)`
  - `convex/podcastGeneration.ts:164`: `async function generateScript(ctx: any, topic: any, research: any)`
  - `convex/embeddings.ts:108`: `handler: async (ctx, { ... }): Promise<any[]>`
  - `convex/embeddings.ts:133`: `filter = (q: any) => q.eq("category", category)`

### Type assertion issues:
- Unsafe cast: `courseId as unknown as string` (`convex/learn/generation.ts:353`)
- Unsafe cast: `episodeId as string` (`convex/podcastGeneration.ts:63`)
- `products` array declared as `let products: any[] = []` in multiple places

### Missing return types:
- Most Convex query/mutation handlers lack explicit return type annotations
- Hook functions like `useVoiceChat` rely heavily on inference rather than explicit contracts

### Positive:
- Good use of Convex's `v` validator for schema definitions — the schema itself is well-typed
- Interface definitions exist for key types like `VoiceChatState` (`hooks/useVoiceChat.ts:8-28`)
- Proper use of typed props in components like `JapanMap` (`components/map/JapanMap.tsx:7-11`)

---

## 4. Error Handling — 4/10

### Issues:

1. **Silent error swallowing** — Multiple catch blocks do nothing:
   - `hooks/useVoiceChat.ts:411-414`: `catch (error) { }` — silently swallows wine-to-sake search failures
   - `components/voice/KikiChat.tsx:283`: `catch (e) {}` — completely empty
   - `convex/podcastGeneration.ts:127-129`: Perplexity failures silently ignored

2. **Inconsistent error handling patterns**:
   - Some functions return `{ success: false, error: "..." }` (e.g., `podcastTTS.ts`, `podcastGeneration.ts`)
   - Some throw errors (e.g., `learn/generation.ts:116`)
   - Some return `null` (e.g., `users.ts:136`)
   - Some use `console.error` only (e.g., `embeddings.ts:63`)

3. **`catch (error: any)`** used in multiple places (`hooks/useVoiceChat.ts:281`, `hooks/useVoiceChat.ts:553`, `components/voice/KikiChat.tsx:336`) — accessing `error.message` without type checking.

4. **No user-facing error recovery** — When API calls fail (Gemini, Perplexity, OpenAI), the UI often just shows a generic error string or fails silently with no retry mechanism.

### Positive:
- Webhook verification in `app/api/webhooks/clerk/route.ts` is properly implemented using Svix
- `podcastTTS.ts` has a retry mechanism with exponential backoff for TTS calls

---

## 5. Code Duplication & Maintainability — 4/10

### Significant Duplication:

1. **User creation logic duplicated 3 times** with different default values:
   - `convex/users.ts:30-51` (createUser)
   - `convex/users.ts:222-246` (saveUserPreferences fallback)
   - `convex/users.ts:288-310` (upsertUser)

2. **Base64-to-Uint8Array conversion** duplicated in at least 3 places:
   - `convex/learn/generation.ts:249-253`
   - `convex/learn/generation.ts:375-379`
   - `convex/podcastTTS.ts:187-191`

3. **Gemini API call pattern** duplicated across:
   - `convex/podcastGeneration.ts:238-251`
   - `convex/podcastGeneration.ts:306-314`
   - `convex/geminiRAG.ts`
   - `convex/podcastRAG.ts`
   - `convex/podcastTTS.ts:134-151`
   - `convex/learn/generation.ts:39-60`
   - `app/api/c1/chat/tools.ts`

4. **Perplexity API call pattern** duplicated across:
   - `convex/perplexityAPI.ts`
   - `convex/podcastGeneration.ts:108-131`
   - `convex/learn/generation.ts:6-27`
   - `convex/map.ts`
   - `convex/dashboard.ts`
   - `convex/pairingTips.ts`

5. **Filter chip button styling** copy-pasted in `DiscoverContent.tsx` (lines 97-101 and 121-125)

6. **Level calculation** duplicated:
   - `convex/users.ts:104`: `Math.floor(newXp / 100) + 1` (simple formula)
   - `convex/gamification.ts:26-31`: `getLevelFromXP()` (uses LEVELS array)
   - `convex/gamification.ts:138-140`: Inline ternary chain (third implementation)
   These three implementations use different logic and could produce different results for the same XP value.

### Massive Function Size:

- `hooks/useVoiceChat.ts:sendMessage` — **240+ lines** in a single function, containing duplicated keyword matching (`text.toLowerCase().includes(...)`) chains and hardcoded response templates.
- The fallback response logic in `sendMessage` (lines 342-550) essentially re-implements a chatbot inside a `setTimeout` callback — this should be a server-side function.

---

## 6. Testing — 1/10

**There are zero test files in the entire codebase.** No unit tests, integration tests, or end-to-end tests.

- No test runner configured (no Jest, Vitest, Playwright, or Cypress)
- No test scripts in `package.json`
- No CI/CD pipeline visible

This means:
- No regression protection
- Refactoring is risky
- No documentation of expected behavior through tests
- No way to verify the AI-generated content pipeline produces valid output

---

## 7. Performance Concerns — 5/10

1. **`.collect()` on full tables** — Multiple queries call `.collect()` to load entire tables into memory:
   - `convex/embeddings.ts:199`: `await ctx.db.query("tippsyProducts").collect()` (loads all 104 products)
   - `convex/embeddings.ts:247-248`: Loads all products just to count embeddings
   - `convex/gamification.ts:121`: `await ctx.db.query("users").collect()` (loads all users)
   - `convex/users.ts:139-161`: Four separate `.collect()` calls in `getUserStats`

2. **Sequential API calls** in `gatherResearch` (`convex/podcastGeneration.ts:72-161`) — Gemini RAG queries and Perplexity queries are executed sequentially in `for` loops rather than concurrently with `Promise.all`.

3. **Deprecated API: `createScriptProcessor`** (`hooks/useVoiceChat.ts:259`) — This Web Audio API is deprecated. Should use `AudioWorklet` instead.

4. **No pagination** — The Discover page loads up to 24 products but the "Load More" button has no implementation (`app/discover/DiscoverContent.tsx:316-318`).

5. **Large GeoJSON loaded client-side** — The `japan-prefectures.geojson` file (13MB) is loaded directly as a source URL (`components/map/JapanMap.tsx:63`).

---

## 8. Code Style & Consistency — 6/10

**Positive:**
- Consistent use of functional components and hooks
- ESLint and Prettier configured
- Good component naming conventions (PascalCase for components, camelCase for utilities)
- Proper use of `"use client"` and `"use node"` directives

**Negative:**
- Inconsistent semicolon usage — some files use semicolons (`app/layout.tsx`), others don't (`convex/podcastGeneration.ts`)
- Mixed quote styles (single and double quotes)
- Excessive `console.log` debug statements left in production code (`convex/podcastTTS.ts:168-176` has 5 debug log lines, `hooks/useVoiceChat.ts` has 8+ debug logs)
- Typos in asset filenames: `sake-enthusist.png` (should be "enthusiast"), `sake-connosieur.png` (should be "connoisseur") (`convex/gamification.ts:17-18`)

---

## 9. API Design — 5/10

**Positive:**
- Clean webhook endpoint with proper verification (`app/api/webhooks/clerk/route.ts`)
- Good use of Convex's typed API with validators
- Proper separation of internal vs public Convex functions in embeddings

**Negative:**
- Convex in-memory message store for C1 chat (`app/api/c1/chat/messageStore.ts`) will lose all state on server restart — not suitable for production
- JSON parsing of AI responses uses fragile regex: `text.match(/\{[\s\S]*\}/)` (`convex/learn/generation.ts:115`) — this will fail on nested JSON or multiple JSON objects
- The `textSearchFallback` is incorrectly defined as `internalMutation` instead of `internalQuery` (`convex/embeddings.ts:185`) — mutations should not be used for read-only operations

---

## Summary of Critical Actions Needed

| Priority | Issue | Location |
|----------|-------|----------|
| **P0** | Remove hardcoded Mapbox token from source | `components/map/JapanMap.tsx:17` |
| **P0** | Move OpenAI API key server-side (remove `NEXT_PUBLIC_` prefix) | `hooks/useVoiceChat.ts`, `hooks/useVoiceToC1.ts`, `components/voice/KikiChat.tsx` |
| **P0** | Add auth guards to admin Convex functions | `convex/gamification.ts:119-147` |
| **P0** | Add authentication to `/api/voice` and `/api/c1/chat` routes | `middleware.ts` |
| **P1** | Add tests (at minimum for Convex functions and critical hooks) | Entire codebase |
| **P1** | Extract shared API call utilities (Gemini, Perplexity, base64) | `convex/` directory |
| **P1** | Replace 47 `any` types with proper types | Multiple files |
| **P1** | Unify user creation into a single function | `convex/users.ts` |
| **P1** | Unify level calculation to a single source of truth | `convex/users.ts`, `convex/gamification.ts` |
| **P2** | Replace `createScriptProcessor` with `AudioWorklet` | `hooks/useVoiceChat.ts:259` |
| **P2** | Add proper pagination to Discover page | `app/discover/DiscoverContent.tsx` |
| **P2** | Remove console.log debug statements | Multiple files |
| **P2** | Fix typos in badge filenames | `convex/gamification.ts:17-18` |
| **P2** | Remove legacy `userProgress` table | `convex/schema.ts:322-336` |
| **P2** | Move Gemini API keys from URL params to headers | `convex/podcastGeneration.ts`, `convex/podcastTTS.ts` |

---

## Verdict

For a **hackathon project built in ~27 hours**, this is an impressive amount of functionality. The architectural choices (Next.js + Convex + Clerk) are solid, the schema design is thoughtful, and the feature set is ambitious.

However, the codebase has **critical security vulnerabilities** (client-exposed API keys, unauthenticated admin endpoints), **zero tests**, **pervasive use of `any` types**, and **significant code duplication** that would need to be addressed before any production deployment. The code shows clear signs of rapid, AI-assisted development — features were prioritized over robustness.

**Recommended next steps:** Address P0 security issues immediately, then add basic test coverage for critical paths, followed by a type-safety pass to eliminate `any` usage.
