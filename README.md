# Elementum - Modern Landing Page

A pixel-perfect, highly responsive, and beautifully animated modern landing page built with React, Vite, Tailwind CSS, and GSAP. 

This project aims to perfectly replicate a premium design file while ensuring fluid responsiveness across all devices, from desktop to mobile screens, with high-end micro-interactions and scroll animations.

## ✨ Features

- **Pixel-Perfect Design**: Accurately translated from a premium Figma design with precise layouts, fonts, margins, and SVG assets.
- **GSAP Animations**: Seamless scroll-triggered animations and staggered text reveals powered by GreenSock (`gsap` & `ScrollTrigger`).
- **Fully Responsive**: Tailored for all viewport sizes, ensuring the design holds up perfectly on desktops, tablets, and mobile devices.
- **Premium Mobile Menu**: A sleek, custom dark-themed side drawer navigation for mobile viewports.
- **Custom Typography**: Integrated local `@font-face` fonts (`Gerbil`, `Satoshi`, `Friends`) optimized for the web.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [GSAP 3](https://gsap.com/)

## 📂 Project Structure

- `src/components/` - Reusable UI sections (`Navbar`, `Hero`, `Features`, `Services`, `Testimonials`, `Footer`)
- `src/assets/fonts/` - Custom `.woff2` fonts used across the application
- `src/assets/icons/` - Specific vector elements and SVGs exported from Figma

## ⚙️ Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/prakhar-174/Elementum.git
cd Elementum
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

## 🎨 Design Details

- **Responsive Approach**: Utilizes modern CSS techniques like `clamp()` for fluid typography, Flexbox, Grid, and Tailwind breakpoints (`md:`, `lg:`, `sm:`).
- **Animations**: Uses `gsap.context()` for clean React integration and memory management, with animations targeting specific section refs for scroll-triggered fades, translates, and scaling effects.

---
*Developed by [Prakhar Tiwari](https://github.com/prakhar-174).*
