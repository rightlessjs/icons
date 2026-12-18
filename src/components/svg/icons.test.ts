/**
 * icons.test.ts — deterministic tests for the built-in icon set.
 *
 * The full [name → exact inner markup] table pins every icon's geometry in
 * one place: a change to ANY definition (svg/definitions.ts) or to the
 * factory/render pipeline (svg-create → svg-registry → svg-string) fails
 * here. Attribute ORDER inside the wrapper is the svg-string output
 * contract (see svg-string.test.ts); this file pins it end-to-end per icon.
 *
 * Importing './icons' registers all built-ins (each factory call — annotated
 * as pure for bundlers — runs its registration on module evaluation); vitest
 * isolates module state per test file, so the registry holds exactly the
 * built-in set — svgExport below asserts the complete exported name list.
 */
import { svgRegistry } from './svg-registry';
import { svgExport } from './svg-export';
import { svgIcons } from './icons';

// Stroke attribute block shared by every stroked element (definitions.ts
// STROKE constant — pinned here once; geometry is pinned per icon below)
const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

// Full standalone wrapper — the svg-string output contract around inner markup
const wrap = (markup: string): string =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">${markup}</svg>`;

// Every built-in as [registry name, exact inner markup] — the geometry pins
const family: ReadonlyArray<readonly [string, string]> = [
    ['check', `<path d="M4 12 L10 18 L20 6" ${S}/>`],
    ['close', `<path d="M6 6l12 12M18 6L6 18" ${S}/>`],
    ['plus', `<path d="M12 5v14M5 12h14" ${S}/>`],
    ['minus', `<path d="M5 12h14" ${S}/>`],
    ['menu', `<path d="M3 6h18M3 12h18M3 18h18" ${S}/>`],
    ['chevronDown', `<path d="M6 9l6 6 6-6" ${S}/>`],
    ['chevronUp', `<path d="M6 15l6-6 6 6" ${S}/>`],
    ['chevronLeft', `<path d="M15 18l-6-6 6-6" ${S}/>`],
    ['chevronRight', `<path d="M9 6l6 6-6 6" ${S}/>`],
    ['unfoldLess', `<path d="M6 7l6 4 6-4" ${S}/><path d="M6 17l6-4 6 4" ${S}/>`],
    ['arrowRight', `<path d="M5 12h14M12 5l7 7-7 7" ${S}/>`],
    ['arrowBack', `<path d="M19 12H5M12 19l-7-7 7-7" ${S}/>`],
    ['copy', `<rect x="9" y="9" width="13" height="13" rx="2" ${S}/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" ${S}/>`],
    ['edit', `<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" ${S}/>`],
    ['mic', `<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" ${S}/><path d="M19 10v2a7 7 0 0 1-14 0v-2" ${S}/><path d="M12 19v3" ${S}/>`],
    ['switch', `<path d="M4 7h16l-3-3" ${S}/><path d="M20 17H4l3 3" ${S}/>`],
    ['fork', `<circle cx="6" cy="5" r="3" ${S}/><circle cx="18" cy="5" r="3" ${S}/><circle cx="18" cy="19" r="3" ${S}/><path d="M6 8v3a5 5 0 0 0 5 5h4" ${S}/><path d="M18 8v8" ${S}/>`],
    ['forkLeft', `<path d="M12 21v-10" ${S}/><path d="M12 11 7 6" ${S}/><path d="M11 6L7 6L7 10" ${S}/>`],
    ['forkRight', `<path d="M12 21v-10" ${S}/><path d="M12 11l5-5" ${S}/><path d="M13 6h4v4" ${S}/>`],
    ['refresh', `<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" ${S}/><path d="M21 3v5h-5" ${S}/>`],
    ['play', `<path d="M5 3l14 9-14 9z" ${S}/>`],
    ['stop', `<rect x="6" y="6" width="12" height="12" rx="1" ${S}/>`],
    ['trash', `<path d="M3 6h18" ${S}/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" ${S}/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" ${S}/><path d="M10 11v6" ${S}/><path d="M14 11v6" ${S}/>`],
    ['download', `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" ${S}/><path d="M7 10l5 5 5-5" ${S}/><path d="M12 15V3" ${S}/>`],
    ['cloudUpload', `<path d="M12 13v8" ${S}/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" ${S}/><path d="m8 17 4-4 4 4" ${S}/>`],
    ['cloudOff', `<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" ${S}/><path d="m3 3 18 18" ${S}/>`],
    ['syncOff', `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" ${S}/><path d="M21 3v5h-5" ${S}/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" ${S}/><path d="M8 16H3v5" ${S}/><path d="m3 3 18 18" ${S}/>`],
    ['phone', `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" ${S}/>`],
    ['mail', `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" ${S}/><path d="M22 6l-10 7L2 6" ${S}/>`],
    ['globe', `<circle cx="12" cy="12" r="10" ${S}/><path d="M2 12h20" ${S}/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" ${S}/>`],
    ['mapPin', `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" ${S}/><circle cx="12" cy="10" r="3" ${S}/>`],
    ['sun', `<circle cx="12" cy="12" r="4" ${S}/><path d="M12 2v2" ${S}/><path d="M12 20v2" ${S}/><path d="m4.93 4.93 1.41 1.41" ${S}/><path d="m17.66 17.66 1.41 1.41" ${S}/><path d="M2 12h2" ${S}/><path d="M20 12h2" ${S}/><path d="m6.34 17.66-1.41 1.41" ${S}/><path d="m19.07 4.93-1.41 1.41" ${S}/>`],
    ['moon', `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" ${S}/>`],
    ['contrast', `<circle cx="12" cy="12" r="10" ${S}/><path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor" stroke="none"/>`],
    ['book', `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" ${S}/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" ${S}/>`],
    ['music', `<path d="M9 18V5l12-2v13" ${S}/><circle cx="6" cy="18" r="3" ${S}/><circle cx="18" cy="16" r="3" ${S}/>`],
    ['gamepad', `<path d="M6 12h4" ${S}/><path d="M8 10v4" ${S}/><path d="M15 13h.01" ${S}/><path d="M18 11h.01" ${S}/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" ${S}/>`],
    ['facebook', `<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor" stroke="none"/>`],
    ['twitter', `<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" fill="currentColor" stroke="none"/>`],
    ['github', `<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="currentColor" stroke="none"/>`],
    ['instagram', `<rect x="2" y="2" width="20" height="20" rx="5" ${S}/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" ${S}/><path d="M17.5 6.5h.01" ${S}/>`],
    ['warning', `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" ${S}/><path d="M12 9v4" ${S}/><path d="M12 17h.01" ${S}/>`],
    ['info', `<circle cx="12" cy="12" r="10" ${S}/><path d="M12 16v-4" ${S}/><path d="M12 8h.01" ${S}/>`],
    ['dot', `<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>`],
    ['ban', `<circle cx="12" cy="12" r="10" ${S}/><path d="m4.9 4.9 14.2 14.2" ${S}/>`],
    ['user', `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" ${S}/><circle cx="12" cy="7" r="4" ${S}/>`],
    ['folder', `<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" ${S}/>`],
    ['search', `<circle cx="11" cy="11" r="8" ${S}/><path d="m21 21-4.3-4.3" ${S}/>`],
    ['terminal', `<path d="m4 17 6-6-6-6" ${S}/><path d="M12 19h8" ${S}/>`],
    ['bug', `<path d="m8 2 1.88 1.88" ${S}/><path d="M14.12 3.88 16 2" ${S}/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" ${S}/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6z" ${S}/><path d="M12 20v-9" ${S}/><path d="M6.53 9C4.6 8.8 3 7.1 3 5" ${S}/><path d="M6 13.12H3" ${S}/><path d="M21 5c0 2.1-1.6 3.8-3.53 4" ${S}/><path d="M21 13.12h-3" ${S}/>`],
    ['settings', `<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" ${S}/><circle cx="12" cy="12" r="3" ${S}/>`],
    ['network', `<rect x="16" y="16" width="6" height="6" rx="1" ${S}/><rect x="2" y="16" width="6" height="6" rx="1" ${S}/><rect x="9" y="2" width="6" height="6" rx="1" ${S}/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" ${S}/><path d="M12 12V8" ${S}/>`],
    ['chat', `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" ${S}/>`],
    ['bell', `<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" ${S}/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" ${S}/>`],
    ['commit', `<circle cx="12" cy="12" r="3" ${S}/><path d="M3 12h6" ${S}/><path d="M15 12h6" ${S}/>`],
    // Expansion batch — appended last (table order mirrors registry key order)
    ['pause', `<rect x="6" y="4" width="4" height="16" rx="1" ${S}/><rect x="14" y="4" width="4" height="16" rx="1" ${S}/>`],
    ['heart', `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.51 4.04 3 5.5l7 7Z" ${S}/>`],
    ['star', `<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" ${S}/>`],
    ['bookmark', `<path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z" ${S}/>`],
    ['home', `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" ${S}/><path d="M9 22V12h6v10" ${S}/>`],
    ['pin', `<path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" ${S}/><circle cx="12" cy="9" r="2.5" ${S}/>`],
    ['image', `<rect x="3" y="3" width="18" height="18" rx="2" ${S}/><circle cx="8.5" cy="8.5" r="1.5" ${S}/><path d="m21 15-5-5L5 21" ${S}/>`],
    ['workflows', `<rect x="3" y="4" width="18" height="4" rx="1" ${S}/><rect x="3" y="10" width="18" height="4" rx="1" ${S}/><rect x="3" y="16" width="18" height="4" rx="1" ${S}/>`],
    ['paste', `<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" ${S}/><rect x="8" y="2" width="8" height="4" rx="1" ${S}/>`],
    ['wand', `<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z" ${S}/><path d="m14 7 3 3M5 6v4M7 8H3M19 14v4M21 16h-4M10 2v2M11 3H9" ${S}/>`],
    ['circle', `<circle cx="12" cy="12" r="9" ${S}/>`],
    ['rectangle', `<rect x="4" y="5" width="16" height="14" rx="0" ${S}/>`],
    ['line', `<path d="M4 20L20 4" ${S}/>`],
    ['lock', `<rect x="3" y="11" width="18" height="11" rx="2" ${S}/><path d="M7 11V7a5 5 0 0 1 10 0v4" ${S}/>`],
    ['hourglass', `<path d="M5 22h14" ${S}/><path d="M5 2h14" ${S}/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" ${S}/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" ${S}/>`],
    ['eye', `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" ${S}/><circle cx="12" cy="12" r="3" ${S}/>`],
    ['bolt', `<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" ${S}/>`],
    ['hammer', `<rect x="4" y="4" width="16" height="6" rx="2" ${S}/><path d="M12 10v10" ${S}/>`],
    ['braces', `<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" ${S}/><path d="M16 3h1a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1" ${S}/>`],
    // Question fallback glyph — appended LAST (table order mirrors registry
    // key order; the Lucide "circle-help" curve + dot without the circle)
    ['question', `<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" ${S}/><path d="M12 17h.01" ${S}/>`]
];

describe('Testing Built-in Icons', () => {
    test('the exported factory keys match the built-in set exactly (registration order)', () => {
        expect(Object.keys(svgIcons)).toEqual(family.map(([name]) => name));
    });

    test('every built-in is registered in the svg registry in the same order', () => {
        expect(Object.keys(svgRegistry())).toEqual(family.map(([name]) => name));
    });

    test('every built-in renders its exact standalone svg string', () => {
        for (const [name, markup] of family) {
            expect(svgIcons[name]()).toBe(wrap(markup));
        }
    });

    test('every built-in carries the shared 24×24 viewBox in the registry', () => {
        for (const [name] of family) {
            expect(svgRegistry(name)?.viewBox).toBe('0 0 24 24');
        }
    });

    test('factories accept per-call options', () => {
        expect(svgIcons.plus({ size: 24 })).toBe(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24px" height="24px" fill="currentColor"><path d="M12 5v14M5 12h14" ${S}/></svg>`
        );
    });

    test('svgExport() exports the complete built-in set', () => {
        expect(Object.keys(svgExport())).toEqual(family.map(([name]) => name));
        // Spot-check one full export entry end-to-end
        expect(svgExport('minus')).toEqual({
            minus: wrap(`<path d="M5 12h14" ${S}/>`)
        });
    });
});
