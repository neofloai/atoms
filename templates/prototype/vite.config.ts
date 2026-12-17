import { fileURLToPath } from 'node:url';

import { atomsReview } from '@neofloai/atoms/review/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Review mode, in review builds only (`npm run build:review`). Every
  // other build has none of it, and fails if it does. See AGENTS.md.
  plugins: [react(), atomsReview()],
  resolve: {
    // Mirrors `paths` in tsconfig.app.json. Change both or neither.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});
