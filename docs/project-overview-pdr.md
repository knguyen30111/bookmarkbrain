# BookmarkBrain - Product Development Requirements

## Project Overview

**Codename:** BookmarkBrain
**Tagline:** "Smart bookmarks. Local AI. Your privacy."
**Version:** 1.0.0
**Last Updated:** 2025-12-02

## Vision Statement

Privacy-first AI bookmark manager that works locally. Users can:
- Save bookmarks without manual organization
- Search using natural language
- Let AI auto-categorize, tag, and summarize
- Keep all data LOCAL on device
- Sync across browsers with E2E encryption (Pro tier)

## Target Users

### Primary: Knowledge Worker
- Developers, researchers, designers, students
- Save 50-200 bookmarks/month
- Frustrated with manual organization
- Privacy-conscious
- Willing to pay $5/month

### Secondary: Casual Saver
- Save 10-30 bookmarks/month
- "Save and forget, find later" mentality
- Free tier sufficient
- May upgrade if value shown

## Business Model

| Tier | Price | Features |
|------|-------|----------|
| Free | $0/forever | 500 bookmarks, Local AI, Basic search, 3 collections |
| Pro | $5/month | Unlimited bookmarks, Cloud AI, Semantic search, Cross-browser sync |
| Team | $8/user/month | Shared collections, Team analytics, SSO (Future) |

**Year 1 Target:** 10,000 users, 1,000 Pro subscribers, $60,000 ARR

## Competitive Positioning (USP)

1. **LOCAL AI FIRST** - Unlike Raindrop.io, mymind (cloud AI)
2. **PRIVACY BY DEFAULT** - Unlike Pocket, Diigo (tracking)
3. **ZERO-ORGANIZATION** - Unlike traditional bookmark managers
4. **AFFORDABLE AI** - $5/mo vs $10-20/mo competitors

## Development Phases

### Phase 1: MVP (Weeks 1-4)
- Quick bookmark save (1-click)
- Local AI tagging (WebLLM)
- Basic keyword search
- Collections (max 3 for free)
- Import/Export

### Phase 2: Core Features (Weeks 5-8)
- Semantic search (Pro)
- Auto-categorization
- Side panel full view
- Dead link detection

### Phase 3: Pro Features (Weeks 9-12)
- Cross-browser sync (E2E encrypted)
- Cloud AI option
- AI summaries
- Page archive
- Analytics dashboard

### Phase 4: Growth (Post-Launch)
- Tab groups integration
- Browser history integration
- Team features

## Success Metrics

| Metric | Target |
|--------|--------|
| Month 1 Users | 1,000 |
| Month 3 Users | 5,000 |
| Month 6 Users | 10,000 |
| Pro Conversion | 10% |
| 30-day Retention | 40% |

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| WebGPU not supported | High | WASM fallback |
| Model download size (~500MB) | Medium | Progressive loading, cache |
| Manifest V3 limitations | Medium | Service worker architecture |
| Privacy regulations | Low | Local-first design |
