/**
 * svg-export.test.ts — deterministic tests for svgExport.
 *
 * SELECTION RULES (svg-export.ts):
 *   no names        → every registered icon, in registration order
 *   string name     → single-icon map
 *   array of names  → unknown names skipped silently
 *
 * This file only registers its own entries — it never imports icons.ts.
 */
import { svgRegistry } from './svg-registry';
import { svgExport } from './svg-export';

// Registry entries used across these tests
svgRegistry({
    'export-alpha': { content: '<path d="M1 1"/>', viewBox: '0 0 24 24' },
    'export-beta': { content: '<circle r="3"/>', viewBox: '0 0 8 8' }
});

describe('Testing svgExport', () => {
    test('no names exports every registered icon in registration order', () => {
        expect(svgExport()).toEqual({
            'export-alpha':
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M1 1"/></svg>',
            'export-beta':
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="1em" height="1em" fill="currentColor"><circle r="3"/></svg>'
        });
    });

    test('a single string name exports a one-key map', () => {
        expect(svgExport('export-alpha')).toEqual({
            'export-alpha':
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M1 1"/></svg>'
        });
    });

    test('unknown names in the list are skipped', () => {
        expect(Object.keys(svgExport(['export-alpha', 'export-missing', 'export-beta']))).toEqual([
            'export-alpha',
            'export-beta'
        ]);
    });

    test('options apply to every exported icon', () => {
        expect(svgExport(['export-alpha'], { size: 16, fill: '#123456' })).toEqual({
            'export-alpha':
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16px" height="16px" fill="#123456"><path d="M1 1"/></svg>'
        });
    });

    test('an all-unknown selection exports an empty map', () => {
        expect(svgExport(['export-never-1', 'export-never-2'])).toEqual({});
    });
});
