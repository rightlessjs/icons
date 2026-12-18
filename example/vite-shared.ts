// Shared resolution rules for the example app's Vite entry points
// (vite.config.ts for dev/build and vitest.config.ts for tests). Dev, build,
// and test must resolve '@rightless/icons' identically, otherwise a green test
// suite would not say anything about the deployed bundle.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Absolute path of example/ (this file's directory), cwd-independent.
export const EXAMPLE_ROOT = path.dirname(fileURLToPath(import.meta.url));

// The example consumes the package exactly like an external consumer, but
// from library SOURCE, so the gallery always tracks the committed package.
export function exampleResolve(): { alias: Record<string, string> } {
    return {
        alias: {
            '@rightless/icons': path.resolve(EXAMPLE_ROOT, '../src/index.ts')
        }
    };
}

// Normalise a deployment subpath into Vite's leading+trailing slash form.
export function normalizeBase(value: string | undefined): string {
    if (value === undefined) return '/';
    const trimmed = value.replace(/^\/+/, '').replace(/\/+$/, '');
    return trimmed.length === 0 ? '/' : `/${trimmed}/`;
}