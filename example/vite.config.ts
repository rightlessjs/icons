// Vite config for the example gallery (`npm run example:dev` /
// `npm run example:build` / `npm run example:preview`). The example is not
// published: package.json ships only `src`, so nothing here enters the tarball.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { EXAMPLE_ROOT, exampleResolve, normalizeBase } from './vite-shared.ts';

export default defineConfig({
    // Pin the root to example/ so index.html and dist stay inside the example.
    root: EXAMPLE_ROOT,
    // GitHub Pages serves this repo under /<repo-name>/; the deploy workflow
    // passes --base explicitly, and EXAMPLE_BASE is the env-var equivalent.
    base: normalizeBase(process.env.EXAMPLE_BASE),
    plugins: [react()],
    resolve: exampleResolve(),
    server: {
        // Fixed port, distinct from dashboards (8300) and the other examples.
        port: 8310,
        host: true
    },
    build: {
        // Relative to root (example/) -> example/dist, the Pages artifact.
        outDir: 'dist',
        emptyOutDir: true,
        sourcemap: true
    },
    preview: {
        port: 8310
    }
});