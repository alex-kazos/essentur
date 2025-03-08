# Essentur

A modern web application built with React, TypeScript, and Vite, featuring a professional business website with portfolio showcases, and product information.

## Features

- 🎨 Modern UI with Tailwind CSS
- 🔄 Drag and drop functionality using dnd-kit
- 📱 Responsive design
- ⚡ Fast development with Vite
- 🎯 Type safety with TypeScript

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Chart.js
- React Router DOM
- React Hook Form
- Framer Motion
- DND Kit

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm (comes with Node.js)
- Git

## Installation

1. Clone the repository
```bash
git clone https://github.com/Essentur/essentur.git
cd essentur
```

2. Install dependencies
```bash
npm install
```

## Development

To start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Linting

To run the linter:
```bash
npm run lint
```

## Project Structure

```
essentur/
├── src/                 # Source files
│   ├── app/             # Application-specific functionality
│   ├── assets/          # Static assets (images, etc.)
│   ├── components/      # Reusable UI components
│   │   ├── auth/        # Authentication components
│   │   ├── layout/      # Layout components like Navbar
│   │   ├── sections/    # Page section components
│   │   └── ui/          # Primitive UI components
│   ├── contexts/        # React context providers
│   ├── data/            # Static data and mock data
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility libraries
│   ├── pages/           # Page components
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions
├── public/              # Static assets
├── index.html           # Entry HTML file
├── package.json         # Project dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── tailwind.config.js   # Tailwind CSS configuration
```

## License

This project is licensed under the MIT License.
