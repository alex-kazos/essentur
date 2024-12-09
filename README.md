# Essentur

A modern web application built with React, TypeScript, and Vite, featuring drag-and-drop functionality, charts, and Supabase integration.

## Features

- 📊 Data visualization with Chart.js
- 🎨 Modern UI with Tailwind CSS
- 🔄 Drag and drop functionality using dnd-kit
- 🔐 Authentication with Supabase
- 📱 Responsive design
- ⚡ Fast development with Vite
- 🎯 Type safety with TypeScript

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Supabase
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
cd essentur-site
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory and add your Supabase credentials
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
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
essentur-site/
├── src/              # Source files
├── public/           # Static assets
├── dist/             # Production build
├── .env              # Environment variables
├── .gitignore        # Git ignore rules
├── index.html        # Entry HTML file
├── package.json      # Project dependencies and scripts
├── tsconfig.json     # TypeScript configuration
├── vite.config.ts    # Vite configuration
└── tailwind.config.js # Tailwind CSS configuration
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
