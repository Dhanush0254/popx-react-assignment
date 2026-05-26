# PopX React Assignment

## Features

- Pixel perfect UI
- React Router navigation
- Reusable components (Input, Button, ProfileCard, MobileLayout)
- Responsive mobile-centered layout
- Smooth page transitions with Framer Motion
- Local storage persistence for user data
- Clean architecture and folder structure

## Tech Stack

- React
- Vite
- React Router DOM
- Framer Motion
- React Icons
- CSS (component-scoped)

## Project Structure

```
src/
├── assets/          → Static assets (avatar, logo)
├── components/      → Reusable UI components
│   ├── MobileLayout/
│   ├── Input/
│   ├── Button/
│   └── ProfileCard/
├── context/         → React Context (UserContext)
├── pages/           → Route pages (Welcome, Login, Register, Account)
├── App.jsx          → Root component with routing
├── main.jsx         → Entry point
└── global.css       → Global styles and reset
```

## Run Locally

```bash
npm install
npm run dev
```

## Scripts

| Command         | Description             |
| --------------- | ----------------------- |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production    |
| `npm run preview` | Preview production build |
