#!/usr/bin/env bash
set -e

ROOT="tangedco-smart-bill"
rm -rf "$ROOT"
mkdir -p "$ROOT"

# helper to write files
write() {
  local path="$ROOT/$1"
  mkdir -p "$(dirname "$path")"
  cat > "$path"
}

echo "Creating project in ./$ROOT ..."

write package.json <<'EOF'
{
  "name": "tangedco-smart-bill",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start -p $PORT",
    "lint": "next lint",
    "test": "vitest"
  },
  "dependencies": {
    "next": "15.0.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "clsx": "^1.2.1",
    "recharts": "^2.6.2"
  },
  "devDependencies": {
    "typescript": "^5.6.2",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.23",
    "autoprefixer": "^10.4.14",
    "vitest": "^1.3.0",
    "@types/react": "^18.2.21",
    "@types/node": "^20.3.1",
    "ts-node": "^10.9.1"
  }
}
EOF

write tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["DOM", "ES2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "baseUrl": ".",
    "paths": {
      "~/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", "data/**/*.json"],
  "exclude": ["node_modules"]
}
EOF

write next.config.js <<'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true
  }
};

module.exports = nextConfig;
EOF

write tailwind.config.js <<'EOF'
module.exports = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        tangedco: {
          50: "#f6fbff",
          100: "#e6f2ff",
          300: "#92c1ff",
          500: "#0077b6",
          700: "#003f5c"
        }
