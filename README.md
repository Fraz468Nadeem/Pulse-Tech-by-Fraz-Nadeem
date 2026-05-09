# Web Application

A modern React application built with Vite, React Router, and Tailwind CSS.

## Quick Start

### For Development (Local Use Only)
```bash
npm install
npm run dev
```
Open http://localhost:3000

### For Sharing/Deployment

#### Method 1: Production Build (Recommended)
```bash
npm run build
npm run start
```
This creates a production build and serves it at http://localhost:3000

#### Method 2: Share the Build Files
1. Run `npm run build`
2. Share the `dist/apps/web` folder
3. Recipient can open `index.html` in a browser

#### Method 3: Deploy to Hosting
- **Netlify**: Upload `dist/apps/web` folder
- **Vercel**: Connect your GitHub repo
- **GitHub Pages**: Use `dist/apps/web` as publish directory

## Project Structure
```
web/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── context/        # React context
│   ├── hooks/          # Custom hooks
│   ├── lib/            # Utilities
│   └── data/           # Static data
├── .vscode/            # VS Code configuration
└── dist/apps/web/      # Production build output
```

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Preview production build
- `npm run lint` - Run ESLint

## Technology Stack
- React 18
- Vite
- React Router
- Tailwind CSS
- Radix UI components
- Framer Motion animations
