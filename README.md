# KalkiOS

Digital Sovereignty Without Compromise - A standalone landing page for the KalkiOS operating system.

## About

KalkiOS is an open-source operating system built for AI, privacy, and digital sovereignty. This is the official landing page showcasing:

- 🔒 **Total Encryption** - Full-disk encryption with secure boot
- 🧠 **Local AI** - Run AI models locally without cloud dependencies
- 📵 **No Telemetry** - Zero tracking, zero data collection
- 🔌 **Offline-First** - Boot and run without internet
- 📖 **Open Source** - Every line of code is yours to inspect

## Tech Stack

- **React** + **TypeScript** - Modern component architecture
- **Vite** - Lightning-fast build tool
- **Tailwind CSS v4** - Utility-first styling with @tailwindcss/postcss
- **Framer Motion** - Smooth animations
- **xterm.js** - Terminal simulation in hero section

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment on Vercel

This project is configured for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect the configuration and deploy

The `vercel.json` file contains all necessary build settings.

## Project Structure

```
kalkios/
├── src/
│   ├── components/          # React components
│   │   ├── HeroSection.tsx
│   │   ├── IdentitySection.tsx
│   │   ├── TechnicalFeaturesSection.tsx
│   │   ├── ScreenshotsSection.tsx
│   │   ├── RoadmapSection.tsx
│   │   ├── DownloadSection.tsx
│   │   ├── ManifestoFooter.tsx
│   │   └── RotatingSlogan.tsx
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── vercel.json              # Vercel deployment config
└── package.json
```

## License

Open Source - See the main KalkiOS repository for license details.

## Links

- [GitHub Repository](https://github.com/kalki-os/kalki-os)
- [Documentation](https://github.com/kalki-os/kalki-os/wiki)
- [Community](https://github.com/kalki-os/kalki-os/discussions)
