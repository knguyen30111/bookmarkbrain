# BookmarkBrain - Deployment Guide

## Build Commands

```bash
# Development
npm run dev           # Start dev server with HMR

# Production builds
npm run build         # Build for Chrome
npm run build:firefox # Build for Firefox
npm run build:safari  # Build for Safari
```

## Chrome Web Store Deployment

### Prerequisites
- Chrome Developer Account ($5 one-time fee)
- Extension package (ZIP file)
- Store listing assets

### Store Listing Requirements

| Asset | Dimensions | Notes |
|-------|------------|-------|
| Icon | 128x128 | PNG, no alpha |
| Screenshots | 1280x800 or 640x400 | 5 minimum |
| Small tile | 440x280 | Promotional |
| Large tile | 920x680 | Optional |
| Marquee | 1400x560 | Optional |

### Listing Content

**Name:** BookmarkBrain - Smart Bookmark Manager

**Short Description (132 chars max):**
> AI-powered bookmark manager. Local AI tagging, semantic search. Privacy-first. No cloud required.

**Category:** Productivity

**Languages:** English (US), Vietnamese

### Deployment Steps

1. **Build extension**
   ```bash
   npm run build
   cd dist && zip -r ../bookmarkbrain.zip .
   ```

2. **Chrome Developer Dashboard**
   - Go to https://chrome.google.com/webstore/devconsole
   - Create new item
   - Upload ZIP file
   - Fill in store listing
   - Submit for review

3. **Review Timeline**
   - Initial review: 1-3 business days
   - Updates: Usually within 24 hours

## Firefox Add-ons Deployment

### Prerequisites
- Mozilla Developer Account (free)
- Web Extension package

### Deployment Steps

1. **Build for Firefox**
   ```bash
   npm run build:firefox
   ```

2. **Submit to AMO**
   - Go to https://addons.mozilla.org/developers/
   - Submit new add-on
   - Upload ZIP
   - Fill in listing

## Safari Extension Deployment

### Prerequisites
- Apple Developer Account ($99/year)
- Xcode
- macOS

### Deployment Steps

1. **Convert to Safari extension**
   ```bash
   xcrun safari-web-extension-converter dist/
   ```

2. **Open in Xcode**
   - Build and test locally
   - Archive for distribution

3. **Submit to App Store**
   - Use App Store Connect
   - Fill in metadata
   - Submit for review

## Backend Deployment (Pro Tier)

### Supabase Setup

1. Create project at https://supabase.com
2. Configure auth providers
3. Create database tables
4. Deploy edge functions

### Cloudflare Workers (Alternative)

```bash
# Install Wrangler
npm install -g wrangler

# Deploy
wrangler deploy
```

### Stripe Integration

1. Create Stripe account
2. Configure products/prices
3. Set up webhooks
4. Test with Stripe CLI

## Environment Variables

### Extension (build time)
```env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx
VITE_STRIPE_PUBLIC_KEY=pk_xxx
```

### Backend (runtime)
```env
SUPABASE_SERVICE_KEY=xxx
STRIPE_SECRET_KEY=sk_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
OPENAI_API_KEY=sk-xxx
```

## Pre-Launch Checklist

### Technical
- [ ] All MVP features working
- [ ] Unit tests passing (>80% coverage)
- [ ] E2E tests passing
- [ ] Performance benchmarks met
  - Popup opens in <500ms
  - Search results in <200ms
  - AI tagging in <2s
- [ ] Memory usage <500MB
- [ ] Works on Chrome, Edge, Firefox
- [ ] Error tracking setup (Sentry)

### Content
- [ ] Store listing complete
- [ ] Screenshots ready (5+)
- [ ] Privacy policy published
- [ ] Landing page live
- [ ] Documentation ready

### Marketing
- [ ] Product Hunt draft ready
- [ ] Twitter announcement ready
- [ ] Reddit posts drafted

## Post-Launch Monitoring

### Metrics to Track
- Chrome Web Store installs
- Error rate (Sentry)
- User retention (30-day)
- Pro conversion rate
- Feature usage

### Support Channels
- Email: support@bookmarkbrain.app
- Twitter: @bookmarkbrain
- GitHub Issues
