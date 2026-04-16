# Gestor-de-Empleados-

A modern employee management system built with Next.js and TypeScript.

## Features

- 🏢 Employee management dashboard
- 📊 Performance tracking
- 🔐 Secure authentication
- 📱 Responsive design
- 🚀 Built with Next.js 14 and TypeScript

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS (ready to be configured)
- **Linting**: ESLint with Next.js configuration
- **Formatting**: Prettier

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gestor-de-empleados
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `dev` - Runs the development server
- `build` - Creates an optimized production build
- `start` - Starts the production server
- `lint` - Runs ESLint to check for code issues
- `lint:fix` - Runs ESLint and automatically fixes issues
- `type-check` - Runs TypeScript compiler to check for type errors

## Project Structure

```
├── src/
│   ├── app/                 # Next.js 13+ App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utility functions and configurations
│   └── types/              # TypeScript type definitions
├── public/                  # Static assets
├── .env.local.example       # Environment variables example
├── .eslintrc.json          # ESLint configuration
├── .gitignore              # Git ignore rules
├── .prettierrc             # Prettier configuration
├── next.config.js          # Next.js configuration
├── package.json            # Dependencies and scripts
├── README.md               # Project documentation
└── tsconfig.json           # TypeScript configuration
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.