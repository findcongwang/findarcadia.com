# Arcadia Wellness Retreats (沐然旅休)

A beautiful, responsive website for Arcadia Wellness Retreats, featuring dual language support (English/Chinese) and built with Astro, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Dual Language Support**: Complete English and Chinese translations
- **Responsive Design**: Mobile-first approach with beautiful layouts
- **Modern Tech Stack**: Built with Astro, TypeScript, and Tailwind CSS
- **Aceternity UI Components**: Custom UI components for a polished look
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Static site generation with minimal JavaScript

## 🏗️ Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: Custom Aceternity UI inspired components
- **Deployment**: GitHub Pages

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, etc.)
│   └── LanguageSwitcher.astro
├── i18n/               # Internationalization
│   └── translations.ts # English and Chinese translations
├── layouts/            # Page layouts
│   └── Layout.astro    # Main layout with navigation
├── pages/              # Website pages
│   ├── index.astro     # Homepage
│   ├── about.astro     # About page
│   ├── programs.astro  # Programs & Experiences
│   ├── accommodations.astro # Accommodations
│   ├── location.astro  # Location & Nearby
│   ├── booking.astro   # Booking form
│   └── contact.astro   # Contact page
├── lib/                # Utility functions
│   └── utils.ts        # Helper functions
└── styles/             # Global styles
    └── global.css      # Tailwind CSS imports and custom styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/findcongwang/findarcadia.com.git
cd findarcadia.com
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:4321`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run astro` - Run Astro CLI commands

## 🌐 Pages

### Homepage (`/`)
- Hero section with brand introduction
- Features overview
- Programs preview
- Call-to-action sections

### About (`/about`)
- Mission and values
- Target audience information
- Brand story

### Programs & Experiences (`/programs`)
- Day retreat packages
- 2-day/2-night wellness retreats
- Personalized activities
- BBQ options
- Self-improvement training camps

### Accommodations (`/accommodations`)
- Luxury glamping options (Yurts, Bell Tents)
- Tent sites (Self-pitch and BYO)
- Shared amenities
- Special features (Jacuzzi, Sauna)

### Location & Nearby (`/location`)
- Address and driving directions
- Dark sky preserve information
- Nearby attractions
- Travel tips

### Booking (`/booking`)
- Comprehensive booking form
- Pricing overview
- Booking process explanation
- Contact information

### Contact (`/contact`)
- Contact details
- Contact form
- Social media links
- FAQ section

## 🎨 Design System

### Colors
- **Primary**: `#0f4746` (Dark teal)
- **Secondary**: `#498280` (Light teal)
- **Text**: White on dark backgrounds, dark colors on light backgrounds

### Typography
- Clean, modern typography using system fonts
- Proper hierarchy with heading sizes
- Readable line heights and spacing

### Components
- Custom Button component with variants
- Card components for content sections
- Language switcher for dual language support
- Responsive navigation with mobile menu

## 🌍 Internationalization

The website supports both English and Chinese languages:

- **Language Detection**: Automatic detection with URL parameter fallback
- **URL Parameters**: `?lang=en` or `?lang=zh` to switch languages
- **Complete Translations**: All content translated including:
  - Navigation menus
  - Page content
  - Form labels
  - Error messages
  - Meta descriptions

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: 
  - `sm`: 640px and up
  - `md`: 768px and up
  - `lg`: 1024px and up
  - `xl`: 1280px and up
- **Touch Friendly**: Large touch targets and intuitive navigation

## 🚀 Deployment

The website is automatically deployed to GitHub Pages using GitHub Actions:

1. **Automatic Deployment**: Pushes to `main` branch trigger deployment
2. **GitHub Pages**: Hosted at `https://findcongwang.github.io/findarcadia.com`
3. **Custom Domain**: Can be configured for custom domain

### Manual Deployment

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📧 Contact Forms

The website includes contact forms that use Formspree for form handling:

- **Booking Form**: Comprehensive booking request form
- **Contact Form**: General inquiry form
- **Email Integration**: Forms send to `findcongwang@gmail.com`

## 🔧 Customization

### Adding New Pages

1. Create a new `.astro` file in `src/pages/`
2. Import the Layout component
3. Add translations to `src/i18n/translations.ts`
4. Update navigation in `src/layouts/Layout.astro`

### Modifying Translations

Edit `src/i18n/translations.ts` to update content in both languages.

### Styling Changes

- Global styles: `src/styles/global.css`
- Component styles: Use Tailwind classes in components
- Custom CSS: Add to component `<style>` blocks

## 📄 License

This project is private and proprietary to Arcadia Wellness Retreats.

## 🤝 Contributing

This is a private project. For any changes or improvements, please contact the development team.

---

**Arcadia Wellness Retreats (沐然旅休)** - *Longevity, Wellness, Permaculture*