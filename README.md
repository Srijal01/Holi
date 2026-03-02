# Holi Animation Interface

A vibrant, interactive 3D animation celebrating the Holi festival using Next.js and Three.js.

## Features

🎨 **Interactive Color Explosions**: Click anywhere to throw colorful Holi powder
🌈 **Multiple Holi Colors**: Pink, purple, orange, yellow, green, and blue particles
⚡ **Real-time Controls**: Adjust particle count and explosion intensity
🔄 **Auto-play Mode**: Automatic color bursts for continuous celebration
🖱️ **3D Camera Controls**: Rotate, zoom, and explore the scene
✨ **Smooth Animations**: Particle physics with gravity and drag effects

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Controls

- **Click**: Throw color powder at any point
- **Drag**: Rotate the camera view
- **Scroll**: Zoom in/out
- **Particle Count Slider**: Adjust ambient particle density (500-5000)
- **Explosion Intensity Slider**: Control color burst power (1-10)
- **Auto Color Burst Toggle**: Enable/disable automatic explosions

## Technology Stack

- **Next.js 14**: React framework with App Router
- **Three.js**: 3D graphics library
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers for react-three-fiber
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first styling

## Project Structure

```
holi/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Main page with UI
│   │   └── globals.css      # Global styles
│   └── components/
│       ├── HoliScene.tsx    # Main Three.js scene
│       ├── ColorParticles.tsx   # Ambient particle system
│       └── ColorExplosion.tsx   # Explosion effects
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Customization

### Add More Colors

Edit the `holiColors` array in `HoliScene.tsx`:

```typescript
const holiColors = [
  '#FF6B9D', // Add your custom hex colors
  '#YourColor',
]
```

### Adjust Animation Speed

Modify velocity values in `ColorParticles.tsx` and `ColorExplosion.tsx`

### Change Background

Update the gradient in `HoliScene.tsx`:

```typescript
style={{ background: 'your-gradient-here' }}
```

## Performance Tips

- Lower particle count on slower devices
- Reduce explosion intensity for better performance
- Disable auto-play mode when not needed

## License

MIT

## Happy Holi! 🎉

Enjoy the festival of colors! 🌈
