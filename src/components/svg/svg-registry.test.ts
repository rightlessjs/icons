/**
 * svg-registry.test.ts — deterministic tests for the svg registry.
 *
 * BACKING: `objectRegistry` from @presource/core
 * (packages/presource/core/src/object/registry.ts). The registry here is a
 * module-level singleton; vitest isolates module state per test FILE, so the
 * entries created in this file are the only ones present (this file imports
 * svg-registry directly and never icons.ts, whose built-ins would pollute
 * the map). Tests within the file run sequentially and build on each other —
 * the full-map assertion in "raw map" reflects the exact entries registered
 * by the earlier tests.
 */
import { objectHasKey } from '@presource/core';
import { svgRegistry, DEFAULT_VIEW_BOX } from './svg-registry';

describe('Testing Svg Registry', () => {
    test('registering a single icon and reading it back', () => {
        svgRegistry('registry-check-alpha', { content: '<circle r="1"/>', viewBox: '0 0 12 12' });
        expect(svgRegistry('registry-check-alpha')).toEqual({
            content: '<circle r="1"/>',
            viewBox: '0 0 12 12'
        });
    });

    test('unregistered names resolve to undefined', () => {
        expect(svgRegistry('registry-check-missing')).toBe(undefined);
    });

    test('bulk registration with an object', () => {
        svgRegistry({
            'registry-check-beta': { content: '<rect/>', viewBox: '0 0 8 8' },
            'registry-check-gamma': { content: '<line/>', viewBox: '0 0 16 16' }
        });
        expect(svgRegistry('registry-check-beta')).toEqual({ content: '<rect/>', viewBox: '0 0 8 8' });
        expect(svgRegistry('registry-check-gamma')).toEqual({
            content: '<line/>',
            viewBox: '0 0 16 16'
        });
    });

    test('iteration via the each handler exposes every entry', () => {
        const names: string[] = [];
        svgRegistry(({ each }) => {
            each(({ key, value }) => {
                names.push(key);
                // Every entry carries both required SvgStructure fields
                expect(objectHasKey(value, 'viewBox')).toBe(true);
            });
        });
        // Insertion order: alpha (test 1), then beta + gamma (test 3)
        expect(names).toEqual([
            'registry-check-alpha',
            'registry-check-beta',
            'registry-check-gamma'
        ]);
    });

    test('raw map returns every registered entry', () => {
        expect(svgRegistry()).toEqual({
            'registry-check-alpha': { content: '<circle r="1"/>', viewBox: '0 0 12 12' },
            'registry-check-beta': { content: '<rect/>', viewBox: '0 0 8 8' },
            'registry-check-gamma': { content: '<line/>', viewBox: '0 0 16 16' }
        });
    });

    test('re-registering the same name overwrites the entry', () => {
        svgRegistry('registry-check-alpha', { content: '<polygon/>', viewBox: '0 0 99 99' });
        expect(svgRegistry('registry-check-alpha')).toEqual({
            content: '<polygon/>',
            viewBox: '0 0 99 99'
        });
        // The raw map keeps the same key set — only the alpha entry changed
        expect(objectHasKey(svgRegistry(), 'registry-check-beta')).toBe(true);
    });

    test('default viewBox constant is the 24×24 grid', () => {
        expect(DEFAULT_VIEW_BOX).toBe('0 0 24 24');
    });
});
