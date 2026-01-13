# TX Load Runners - Modern Website

A modern, single-page application built with Next.js 14, TypeScript, and Tailwind CSS. This is a complete redesign of the TX Load Runners website with all existing content preserved and enhanced with a modern, responsive design.

## Features

- 🚀 **Next.js 14** with App Router
- 💅 **Tailwind CSS** for modern, responsive styling
- 📱 **Fully Responsive** design for all devices
- ⚡ **Fast Performance** with optimized loading
- 🎨 **Modern UI/UX** with smooth animations
- 📝 **All Original Content** preserved and enhanced

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page component
│   └── globals.css     # Global styles
├── components/
│   ├── Navigation.tsx  # Navigation bar with smooth scroll
│   ├── Hero.tsx        # Hero section with main content
│   ├── About.tsx       # About us section
│   ├── Services.tsx    # Services section
│   ├── Employment.tsx  # Employment opportunities
│   ├── Contact.tsx     # Contact form and information
│   └── Footer.tsx      # Footer with links
└── public/             # Static assets (if any)
```

## Sections

1. **Home/Hero** - Main introduction and company motto
2. **About Us** - Company mission and values
3. **Services** - Dispatch, Drivers, and Shippers services
4. **Employment** - Job opportunities and requirements
5. **Contact** - Contact form and company information

## Customization

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Content**: Update component files in the `components/` directory
- **Styling**: Modify Tailwind classes or add custom CSS in `globals.css`

## Deployment

This site can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any Node.js hosting service**

## License

All rights reserved - TX Load Runners
