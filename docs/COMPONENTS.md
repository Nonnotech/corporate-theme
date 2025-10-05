# 📚 Component Documentation

Complete reference for all NonnoTech Corporate Theme components.

---

## Table of Contents

1. [Header](#header)
2. [Hero](#hero)
3. [Stats](#stats)
4. [ProductShowcase](#productshowcase)
5. [TechStack](#techstack)
6. [CaseStudies](#casestudies)
7. [Testimonials](#testimonials)
8. [FAQ](#faq)
9. [ContactForm](#contactform)
10. [Footer](#footer)

---

## Header

Sticky navigation bar with mobile menu support.

### Usage

```tsx
import { Header } from '@nonnotech/corporate-theme';

<Header />
```

### Features

- ✅ Sticky scroll behavior
- ✅ Mobile hamburger menu
- ✅ Smooth scroll to sections
- ✅ Gradient logo effect
- ✅ CTA button highlight

### Customization

The Header component automatically adapts to your page sections. Customize navigation links by modifying the component.

---

## Hero

Animated hero section with dynamic typed text effect.

### Usage

```tsx
import { Hero } from '@nonnotech/corporate-theme';

<Hero />
```

### Features

- ✅ Typed text animation (rotates through words)
- ✅ Floating gradient backgrounds
- ✅ Grid pattern overlay
- ✅ Scroll indicator
- ✅ Trust badges
- ✅ Dual CTA buttons

### Animation

The hero cycles through these words every 3 seconds:
- Digital Future
- Business Growth
- Technology Stack
- Success Story

---

## Stats

Animated count-up statistics with Intersection Observer.

### Usage

```tsx
import { Stats } from '@nonnotech/corporate-theme';

<Stats />
```

### Features

- ✅ Count-up animation on scroll into view
- ✅ Gradient color schemes per stat
- ✅ Responsive grid layout
- ✅ Additional metrics row

### Default Stats

- **10+** Years Experience
- **500+** Clients Worldwide
- **99.9%** Uptime SLA
- **24/7** Support Available

Plus 3 additional metrics below.

---

## ProductShowcase

Product cards with pricing, features, and CTAs.

### Usage

```tsx
import { ProductShowcase } from '@nonnotech/corporate-theme';

<ProductShowcase />
```

### Features

- ✅ 3-column responsive grid
- ✅ Glassmorphism card design
- ✅ Hover scale effects
- ✅ Icon animations
- ✅ Feature checklists
- ✅ Pricing display
- ✅ CTA buttons

### Default Products

1. **NONNO CMS** - $29/month
   - AI content generation
   - Multi-language support
   - Edge computing ready

2. **XML Digital Signature** - Enterprise pricing
   - Auto insurance policies
   - Regulatory compliant
   - Batch processing

3. **Oracle Consulting** - Custom quotes
   - Performance tuning
   - Database migration
   - 24/7 support

---

## TechStack

Technology showcase with certifications.

### Usage

```tsx
import { TechStack } from '@nonnotech/corporate-theme';

<TechStack />
```

### Features

- ✅ Responsive grid layout
- ✅ Category-based organization
- ✅ Hover effects
- ✅ Certification badges

### Technologies Displayed

**Frontend:**
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

**Backend:**
- Node.js
- PostgreSQL
- Redis
- GraphQL

**Infrastructure:**
- Docker
- Kubernetes
- Edge Computing

**Specialized:**
- Oracle Database
- AI/ML
- Prisma ORM

### Certifications

- Oracle Certified DBA
- ISO 27001 Certified
- GDPR Compliant
- Vercel Partner

---

## CaseStudies

Success stories with detailed metrics and modal view.

### Usage

```tsx
import { CaseStudies } from '@nonnotech/corporate-theme';

<CaseStudies />
```

### Features

- ✅ 3 detailed case studies
- ✅ Modal popup for full details
- ✅ Metrics dashboard
- ✅ Industry tags
- ✅ Before/after comparison

### Case Studies

1. **TechCorp E-Commerce Platform**
   - Industry: E-Commerce
   - Results: 400% performance gain, 75% cost reduction

2. **Delta Insurance Digital Transformation**
   - Industry: Insurance
   - Results: 96% time saved, 500K+ policies processed

3. **StartupHub Growth Platform**
   - Industry: Technology
   - Results: 5x speed increase, 200K+ users supported

---

## Testimonials

Client reviews with ratings and company info.

### Usage

```tsx
import { Testimonials } from '@nonnotech/corporate-theme';

<Testimonials />
```

### Features

- ✅ 4 client testimonials
- ✅ 5-star rating system
- ✅ Company and role display
- ✅ Stats grid below
- ✅ Gradient card backgrounds

### Stats Grid

- **500+** Happy Clients
- **98%** Satisfaction Rate
- **24/7** Support Available
- **10+** Years in Business

---

## FAQ

Accordion-style FAQ with category filtering.

### Usage

```tsx
import { FAQ } from '@nonnotech/corporate-theme';

<FAQ />
```

### Features

- ✅ 10 common Q&As
- ✅ Category filtering
- ✅ Accordion expand/collapse
- ✅ Smooth animations

### Categories

- All
- General
- NONNO CMS
- Oracle Consulting
- XML Digital Signature
- Support
- Security

---

## ContactForm

Lead generation form with validation.

### Usage

```tsx
import { ContactForm } from '@nonnotech/corporate-theme';

<ContactForm />
```

### Features

- ✅ Full contact form
- ✅ Service selection dropdown
- ✅ Form validation
- ✅ Success/error states
- ✅ Contact information display
- ✅ Trust badges

### Form Fields

- Name (required)
- Email (required)
- Company (optional)
- Service interested in (select)
- Message (required)

### Contact Info Display

- Email address
- Phone number
- Office location

### Trust Badges

- 10+ years experience
- 500+ projects completed
- 24/7 support available

---

## Footer

Comprehensive footer with newsletter and social links.

### Usage

```tsx
import { Footer } from '@nonnotech/corporate-theme';

<Footer />
```

### Features

- ✅ 5-column layout
- ✅ Newsletter signup
- ✅ Social media links
- ✅ Product/service links
- ✅ Legal pages
- ✅ Contact information
- ✅ Dynamic copyright year

### Sections

1. **Company Info** - Logo and description
2. **Products** - Product links
3. **Resources** - Documentation, blog, support
4. **Company** - About, careers, contact
5. **Legal** - Privacy policy, terms

### Social Links

- LinkedIn
- GitHub
- Twitter

---

## Best Practices

### Performance

1. **Lazy Loading:** Components use Intersection Observer for animations
2. **Code Splitting:** Import only components you need
3. **Image Optimization:** Use Next.js Image component for logos/avatars

### Accessibility

1. **Semantic HTML:** All components use proper HTML5 elements
2. **ARIA Labels:** Interactive elements have descriptive labels
3. **Keyboard Navigation:** Full keyboard support
4. **Focus Indicators:** Clear focus states

### SEO

1. **Proper Headings:** Hierarchical heading structure (h1 → h6)
2. **Alt Text:** Images have descriptive alt attributes
3. **Structured Data:** Schema.org markup ready
4. **Meta Tags:** Components support SEO metadata

---

## Support

Need help with components?

- 📧 Email: support@nonnotech.com
- 💬 Discord: [Join community](https://discord.gg/nonnotech)
- 📖 Docs: [Full documentation](https://nonnotech.com/docs)
- 🐛 Issues: [GitHub Issues](https://github.com/Nonnotech/corporate-theme/issues)

---

**Last Updated:** October 2025  
**Version:** 1.0.0
