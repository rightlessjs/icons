// Vitest config for the EXAMPLE app only (`npm run test:example`). Separate
// from the library config: the example needs happy-dom + the React transform.
// Root stays pinned to example/ so the suite cannot reach library src tests.
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { EXAMPLE_ROOT, exampleResolve } from './vite-shared.ts';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    root: EXAMPLE_ROOT,
    plugins: [react()],
    resolve: exampleResolve(),
    test: {
        // The package-local setup file works at monorepo depth and when this
        // package is the standalone repo root.
        setupFiles: [fileURLToPath(new URL('../vitest.setup.ts', import.meta.url))],
        environment: 'happy-dom',
        globals: true,
        include: ['src/**/*.{test,spec}.{ts,tsx}'],
        exclude: ['**/node_modules/**', 'dist/**'],
        passWithNoTests: false
    }
});