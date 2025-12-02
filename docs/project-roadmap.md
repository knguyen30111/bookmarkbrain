# BookmarkBrain - Project Roadmap

## Current Status: Phase 0 - Project Initialization

**Last Updated:** 2025-12-02

---

## Phase 0: Project Setup (Current)
**Status:** In Progress
**Target:** Week 0

### Tasks
- [x] Project documentation structure
- [x] Design guidelines
- [x] Code standards
- [ ] Initialize Vite + React + TypeScript project
- [ ] Configure TailwindCSS
- [ ] Set up extension manifest
- [ ] Create folder structure

---

## Phase 1: MVP (Weeks 1-4)
**Status:** Not Started
**Priority:** High

### Features
| Feature | Status | Priority |
|---------|--------|----------|
| Quick Bookmark Save | Not Started | P0 |
| Local AI Tagging | Not Started | P0 |
| Basic Search | Not Started | P0 |
| Collections (3 max) | Not Started | P1 |
| Import/Export | Not Started | P1 |

### Success Criteria
- [ ] 1-click save works reliably
- [ ] AI generates relevant tags
- [ ] Search returns results <200ms
- [ ] Import from Chrome bookmarks works

---

## Phase 2: Core Features (Weeks 5-8)
**Status:** Not Started
**Priority:** High

### Features
| Feature | Status | Priority |
|---------|--------|----------|
| Semantic Search (Pro) | Not Started | P0 |
| Auto-Categorization | Not Started | P0 |
| Side Panel Full View | Not Started | P0 |
| Dead Link Detection | Not Started | P1 |

### Success Criteria
- [ ] Natural language search works
- [ ] AI categories are accurate >80%
- [ ] Side panel loads <300ms
- [ ] Dead links detected accurately

---

## Phase 3: Pro Features (Weeks 9-12)
**Status:** Not Started
**Priority:** Medium

### Features
| Feature | Status | Priority |
|---------|--------|----------|
| Cross-Browser Sync | Not Started | P0 |
| Cloud AI Option | Not Started | P1 |
| AI Summaries | Not Started | P1 |
| Page Archive | Not Started | P2 |
| Analytics Dashboard | Not Started | P2 |

### Success Criteria
- [ ] Sync works across Chrome/Firefox
- [ ] E2E encryption verified
- [ ] Stripe payments work
- [ ] Cloud AI fallback works

---

## Phase 4: Growth Features (Post-Launch)
**Status:** Future
**Priority:** Low

### Features
- Tab Groups Integration
- Browser History Integration
- Team Features (Shared Collections)
- Firefox Extension
- Safari Extension
- Mobile PWA

---

## Milestones

| Milestone | Target Date | Status |
|-----------|-------------|--------|
| Project Setup Complete | Week 0 | In Progress |
| MVP Alpha | Week 4 | Not Started |
| MVP Beta | Week 6 | Not Started |
| Public Launch | Week 8 | Not Started |
| Pro Features | Week 12 | Not Started |
| 1,000 Users | Month 2 | Not Started |
| 1,000 Pro Subscribers | Year 1 | Not Started |

---

## Technical Debt

| Item | Priority | Notes |
|------|----------|-------|
| - | - | No technical debt yet |

---

## Risks & Blockers

| Risk | Impact | Mitigation | Status |
|------|--------|------------|--------|
| WebGPU not supported | High | WASM fallback | Planned |
| Model download size | Medium | Progressive loading | Planned |
| Manifest V3 limits | Medium | Service worker arch | Planned |
| Store rejection | Medium | Thorough testing | Planned |

---

## Notes

- Focus on privacy-first approach for differentiation
- Local AI is key USP - make it work seamlessly
- Keep free tier valuable enough for conversion
- Community launch via Product Hunt, HN, Reddit
