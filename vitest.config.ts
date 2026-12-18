import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Local vitest config for @rightless/icons.
// Matches the template from packages/presource/core/vitest.config.ts with two
// adjustments: coverage includes .tsx component files, and coverage excludes
// the barrel files (index.ts) the same way core excludes its root index.
export default defineConfig({
    test: {
        // Depth-independent: the setup file sits beside this config, so the
        // same path works in the monorepo and when this package is the
        // standalone rightlessjs/icons repo root (../../../ would overshoot).
        setupFiles: [fileURLToPath(new URL('./vitest.setup.ts', import.meta.url))],
        environment: 'happy-dom',
        globals: true,
        include: ['**/*.{test,spec}.{ts,tsx,js,jsx}'],
        passWithNoTests: true,
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            include: ['src/**/*.{ts,tsx}'],
            exclude: ['src/**/*.test.{ts,tsx}', 'src/**/index.ts'],
            reportsDirectory: 'coverage'
        }
    }
});
