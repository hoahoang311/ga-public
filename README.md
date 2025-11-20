# AURORA GRID — Renewable Energy Intelligence Platform

A stunning, production-ready Next.js 14+ website showcasing Aurora Grid's AI-powered operational intelligence platform for renewable energy optimization.

## 🚀 Features

- **Next.js 14+ with App Router** - Modern React framework with server components
- **React Three Fiber** - Immersive 3D visualizations with WebGL
- **Framer Motion** - Smooth scroll animations and micro-interactions
- **Tailwind CSS** - Utility-first styling with custom cyber-punk theme
- **TypeScript** - Full type safety throughout
- **Glassmorphism UI** - Modern glass-effect design system
- **Custom 3D Components** - Solar farms, wind turbines, energy particles, digital globe
- **Terminal Effects** - Typing animations, scanlines, VHS/CRT effects
- **Custom Cursor** - Interactive cursor with blend modes
- **Responsive Design** - Fully optimized for all devices
- **Performance Optimized** - Fast loading with code splitting and lazy loading

## 🎨 Design System

### Color Palette
- **Cyber Cyan**: `#00ffff` - Primary accent
- **Cyber Emerald**: `#10ff88` - Success, energy
- **Cyber Violet**: `#7c3aed` - Secondary accent
- **Cyber Purple**: `#a855f7` - Tertiary accent
- **Cyber Pink**: `#ec4899` - Highlight
- **Dark BG**: `#0a0a0f` - Background
- **Dark Card**: `#12121a` - Card backgrounds

### Typography
- **Headings**: Space Grotesk (sans-serif)
- **Body**: Space Grotesk
- **Code/Mono**: Space Mono

## 📁 Project Structure

```
aurora-grid/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Global styles and effects
├── components/
│   ├── 3d/
│   │   ├── EnergyField.tsx       # 3D distorted sphere
│   │   ├── SolarFarm.tsx         # Animated solar panels
│   │   ├── EnergyParticles.tsx   # Particle system
│   │   ├── DigitalGlobe.tsx      # Wireframe globe
│   │   └── WindTurbine.tsx       # Animated wind turbines
│   ├── Hero.tsx            # Hero section with 3D scene
│   ├── Problem.tsx         # Problem statement section
│   ├── Architecture.tsx    # Solution architecture
│   ├── Economics.tsx       # ROI and case studies
│   ├── Team.tsx            # Team and investors
│   ├── Footer.tsx          # Footer with links
│   ├── CustomCursor.tsx    # Custom cursor component
│   ├── Effects.tsx         # Visual effects overlay
│   └── Terminal.tsx        # Terminal typing animation
├── hooks/
│   └── useScrollAnimation.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## 🛠️ Installation & Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

4. **Build for production:**
```bash
npm run build
npm start
```

## 🎯 Key Components

### Hero Section
- Massive 3D scene with React Three Fiber
- Auto-rotating camera with OrbitControls
- Floating solar panels and wind turbines
- Energy particle effects
- Animated stats and CTAs

### Problem Section
- Terminal-style diagnostic animation
- Problem cards with hover effects
- Dramatic statistics
- Smooth scroll reveals

### Architecture Section
- Interactive 3D digital globe
- Layered architecture visualization
- Tech stack showcase
- Capability grid

### Economics Section
- Animated counter components
- Real-world case studies
- Performance-based pricing model
- ROI calculators

### Team Section
- Team member cards
- Investor logos
- Background metrics
- Call-to-action

## 🎭 Custom Effects

### Scanline Effect
Simulates CRT monitor scanlines for retro-futuristic feel

### VHS Effect
Subtle horizontal line distortion overlay

### Custom Cursor
Dual-ring cursor with blend mode and pointer detection

### Glassmorphism
Frosted glass effect with backdrop blur

### Grid Background
Cyberpunk-style grid overlay

## 🚀 Performance Optimizations

- React Three Fiber uses `<Suspense>` for progressive loading
- Framer Motion uses `useInView` for scroll-based animations
- Code splitting with Next.js automatic optimization
- Font optimization with next/font
- Image optimization ready (add next/image when needed)

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:
```typescript
colors: {
  cyber: {
    cyan: '#00ffff',
    emerald: '#10ff88',
    // ... add your colors
  }
}
```

### 3D Scenes
Modify components in `/components/3d/` to change 3D elements:
- Adjust geometries, materials, animations
- Add new 3D objects
- Modify lighting and camera positions

### Content
Update content directly in each component:
- Hero stats and copy
- Problem statements
- Architecture layers
- Case studies
- Team members

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components are fully responsive with mobile-first design.

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Tech Stack

- **Framework**: Next.js 14.2.3
- **React**: 18.3.1
- **3D**: @react-three/fiber 8.16.2, @react-three/drei 9.105.4
- **Animation**: framer-motion 11.1.7
- **Styling**: Tailwind CSS 3.4.3
- **Language**: TypeScript 5.4.5
- **3D Library**: Three.js 0.163.0

## 📄 License

This is a demonstration project. Customize and use as needed for your projects.

## 🎉 Credits

Built with passion for the renewable energy revolution.

Powered by:
- Next.js
- React Three Fiber
- Framer Motion
- Tailwind CSS

---

**Made with ⚡ by [Your Name] | 2024**
# ga-public
