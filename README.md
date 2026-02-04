1. Add your backend tach stack to the '### Backend' section here
2. Go to ./CLAUDE.md and add your tech stack under '## Technical Stack' section at the end of file.
3. On root of the project create a docs folder, create a new description.md file and describe non technically your project specs (good if used an LLM to generate this description).
4. a) If the backend will be based on NextJS server actions (explicit say in backend tech stack descriptions), the setup for drizzle is done, just create an env with DATABASE_URL, the setup is made for NEON DB.
4. b) If you will use an outter service as BFF, remove the drizzle references from package.json, db folder, drizzle.config and others. Make it explicit how you will connect to backend.

## Tech Stack

### Frontend
- **Next.js 16** with App Router
- **React 19** with Server Components
- **TypeScript** (strict mode)
- **TailwindCSS 4** with custom design tokens
- **Shadcn/ui** components
- **Recharts** for data visualization
- **Lucide React** for icons

### Backend
-  --- Add you technical stack here. ---

### Development
- **ESLint** + **Prettier** for code quality
- **pnpm** for package management
- **Next.js Turbopack** for fast development

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- PostgreSQL database (Neon recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd template
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
DATABASE_URL="your_postgresql_connection_string"
```

## License

MIT
