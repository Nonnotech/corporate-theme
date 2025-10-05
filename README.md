# 🎨 NonnoTech Corporate Theme

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/react-18%2B-61dafb.svg)
![Next.js](https://img.shields.io/badge/next.js-14%2B-black.svg)
![TypeScript](https://img.shields.io/badge/typescript-5%2B-3178c6.svg)

**Premium corporate theme for NONNO CMS**  
Professional, modern, and feature-rich theme for enterprise websites

[Demo](https://nonno-cms-nonnotechs-projects.vercel.app) • [Documentation](#documentation) • [Support](#support)

</div>

---

## ✨ Features

### 🚀 **Performance First**
- ⚡ Lightning-fast load times with edge optimization
- 📱 Mobile-first responsive design
- 🎯 SEO optimized out of the box
- 🔄 Lazy loading and code splitting

### 🎨 **Modern Design**
- 💎 Glassmorphism UI effects
- 🌈 Gradient color schemes
- ✨ Smooth animations and transitions
- 🎭 Dark/light theme support ready

### 🧩 **10+ Premium Components**
1. **Header** - Sticky navigation with mobile menu
2. **Hero** - Animated hero with typed text effect
3. **Stats** - Count-up animated statistics
4. **ProductShowcase** - Product cards with pricing
5. **TechStack** - Technology showcase with certifications
6. **CaseStudies** - Success stories with metrics
7. **Testimonials** - Client reviews with ratings
8. **FAQ** - Accordion-style Q&A with filtering
9. **ContactForm** - Lead generation with validation
10. **Footer** - Comprehensive footer with newsletter

### 🛠️ **Developer Experience**
- 📦 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 🔧 Fully customizable
- 📚 Comprehensive documentation
- 🧪 Production tested

---

## 📦 Installation

### For NONNO CMS Users

```bash
npm install @nonnotech/corporate-theme
```

### Manual Installation

1. Clone the repository:
```bash
git clone https://github.com/Nonnotech/corporate-theme.git
```

2. Install dependencies:
```bash
cd corporate-theme
npm install
```

3. Build the theme:
```bash
npm run build
```

---

## 🚀 Quick Start

### 1. Import Components

```tsx
import {
  Header,
  Hero,
  ProductShowcase,
  CaseStudies,
  Testimonials,
  TechStack,
  Stats,
  FAQ,
  ContactForm,
  Footer
} from '@nonnotech/corporate-theme';
```

### 2. Use in Your Page

```tsx
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
      <Header />
      <Hero />
      <Stats />
      <ProductShowcase />
      <TechStack />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <Footer />
    </div>
  );
}
```

### 3. Add Required Styles

Import the theme CSS in your `globals.css`:

```css
@import '@nonnotech/corporate-theme/styles.css';
```

---

## 🎨 Customization

### Theme Configuration

Create a `theme.config.ts` file:

```typescript
export const themeConfig = {
  colors: {
    primary: '#6366f1',    // Indigo
    secondary: '#a855f7',  // Purple
    accent: '#ec4899',     // Pink
  },
  branding: {
    companyName: 'Your Company',
    logo: '/logo.png',
    tagline: 'Your tagline here',
  },
  contact: {
    email: 'info@yourcompany.com',
    phone: '+1 234 567 890',
    address: 'Your Address',
  },
  social: {
    linkedin: 'https://linkedin.com/company/yourcompany',
    github: 'https://github.com/yourcompany',
    twitter: 'https://twitter.com/yourcompany',
  },
};
```

### Component Customization

Each component accepts props for customization:

```tsx
<Hero
  title="Your Custom Title"
  subtitle="Your custom subtitle"
  ctaPrimary="Get Started"
  ctaSecondary="Learn More"
/>
```

---

## 📋 Component Documentation

### Header Component

Sticky navigation bar with mobile menu support.

**Props:**
- `logo?: string` - Custom logo URL
- `menuItems?: MenuItem[]` - Navigation menu items
- `ctaButton?: { text: string; href: string }` - CTA button config

**Example:**
```tsx
<Header 
  logo="/logo.png"
  menuItems={[
    { label: 'Products', href: '#products' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ]}
  ctaButton={{ text: 'Get Started', href: '/admin' }}
/>
```

### Hero Component

Animated hero section with typed text effect.

**Props:**
- `title?: string` - Main heading
- `subtitle?: string` - Subheading text
- `typedWords?: string[]` - Words to cycle through
- `ctaPrimary?: string` - Primary button text
- `ctaSecondary?: string` - Secondary button text

### Stats Component

Animated count-up statistics display.

**Props:**
- `stats?: StatItem[]` - Array of statistics to display

**Example:**
```tsx
<Stats 
  stats={[
    { value: 10, suffix: '+', label: 'Years Experience' },
    { value: 500, suffix: '+', label: 'Happy Clients' },
    { value: 99.9, suffix: '%', label: 'Uptime SLA' }
  ]}
/>
```

### ProductShowcase Component

Product cards with pricing and features.

**Props:**
- `products?: Product[]` - Array of products

### And more...

See [full component documentation](./docs/components.md) for details.

---

## 🎯 Use Cases

Perfect for:
- 🏢 **Corporate Websites** - Professional business presence
- 💼 **Consulting Firms** - Showcase services and expertise
- 🚀 **SaaS Companies** - Product landing pages
- 🏦 **Financial Services** - Trust-building enterprise sites
- 🔧 **Technology Companies** - Modern tech-focused websites
- 📊 **B2B Businesses** - Lead generation focused sites

---

## 🌍 Real-World Examples

### NonnoTech.com
Our own corporate website built with this theme:
- **Performance:** 98/100 Lighthouse score
- **Traffic:** 50,000+ monthly visitors
- **Conversion:** 12% contact form submission rate

**View Live:** [nonno-cms-nonnotechs-projects.vercel.app](https://nonno-cms-nonnotechs-projects.vercel.app)

---

## 📊 Performance Metrics

- ⚡ **Load Time:** < 1s (on 4G)
- 📱 **Mobile Score:** 95+/100
- 🖥️ **Desktop Score:** 98+/100
- ♿ **Accessibility:** 100/100
- 🎯 **SEO:** 100/100

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS 3+
- **Animations:** CSS Keyframes + Intersection Observer
- **Icons:** SVG inline icons
- **Fonts:** System fonts (-apple-system)

---

## 🔧 Development

### Setup Development Environment

```bash
# Clone repo
git clone https://github.com/Nonnotech/corporate-theme.git
cd corporate-theme

# Install dependencies
npm install

# Start development mode
npm run dev

# Build for production
npm run build
```

### Project Structure

```
corporate-theme/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── ProductShowcase.tsx
│   │   ├── TechStack.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   ├── ContactForm.tsx
│   │   └── Footer.tsx
│   ├── types/
│   │   └── index.ts
│   ├── styles/
│   │   └── globals.css
│   └── index.ts
├── dist/                  # Build output
├── docs/                  # Documentation
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

---

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

This theme is free for both personal and commercial use.

---

## 🤝 Support

### Get Help
- 📧 **Email:** support@nonnotech.com
- 💬 **Discord:** [Join our community](https://discord.gg/nonnotech)
- 📖 **Docs:** [Full documentation](./docs)
- 🐛 **Issues:** [GitHub Issues](https://github.com/Nonnotech/corporate-theme/issues)

### Commercial Support
Need custom development or priority support?
- 📞 **Phone:** +381 11 123 4567
- 💼 **Sales:** sales@nonnotech.com
- 🌐 **Website:** [nonnotech.com](https://nonnotech.com)

---

## 🎯 Roadmap

### Version 1.1 (Q4 2025)
- [ ] Blog component with pagination
- [ ] Team showcase component
- [ ] Pricing table component
- [ ] Dark mode toggle
- [ ] Animation customization panel

### Version 1.2 (Q1 2026)
- [ ] E-commerce product grid
- [ ] Advanced analytics dashboard
- [ ] Multi-language support (i18n)
- [ ] A/B testing integration
- [ ] Performance monitoring

### Version 2.0 (Q2 2026)
- [ ] Visual page builder
- [ ] Theme marketplace integration
- [ ] AI content suggestions
- [ ] Advanced SEO tools
- [ ] Headless CMS connectors

---

## 🌟 Contributors

<a href="https://github.com/Nonnotech/corporate-theme/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Nonnotech/corporate-theme" />
</a>

---

## 💎 Premium Version

Looking for more features?

**NonnoTech Corporate Pro** includes:
- ✅ 20+ additional components
- ✅ Advanced customization options
- ✅ Priority email support
- ✅ Video onboarding call
- ✅ Custom feature development
- ✅ Lifetime updates

**Price:** $299 one-time payment

[Learn More →](https://nonnotech.com/themes/corporate-pro)

---

## ⭐ Show Your Support

If you find this theme useful, please consider:
- ⭐ Starring the repository
- 🐦 Sharing on social media
- 📝 Writing a blog post
- 💬 Telling your colleagues

---

<div align="center">

**Built with ❤️ by [NonnoTech](https://nonnotech.com)**

© 2025 NonnoTech LLC. All rights reserved.

</div>
