/**
 * svg-string.test.ts — deterministic tests for svgString and svgDataUri.
 *
 * ATTRIBUTE ORDER CONTRACT (svg-string.ts): xmlns, viewBox, width, height,
 * fill, class, then extra attributes. Every assertion below is an exact
 * full-string comparison, so any ordering change breaks loudly.
 *
 * This file only registers its own entries — it never imports icons.ts, so
 * the registry contains exactly the entries created here.
 */
import { svgRegistry } from './svg-registry';
import { svgString, svgDataUri } from './svg-string';

// Registry entries used across these tests
svgRegistry({
    'string-alpha': { content: '<path d="M1 1 L 2 2"/>', viewBox: '0 0 24 24' },
    'string-tiny': { content: '<circle r="2"/>', viewBox: '0 0 8 8' }
});

// The exact no-options rendering of 'string-alpha', reused by the data-uri test
const ALPHA_DEFAULT =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M1 1 L 2 2"/></svg>';

describe('Testing svgString', () => {
    test('default rendering: xmlns, viewBox, 1em size, currentColor fill', () => {
        expect(svgString('string-alpha')).toBe(ALPHA_DEFAULT);
    });

    test('registered viewBox is used instead of the default', () => {
        expect(svgString('string-tiny')).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="1em" height="1em" fill="currentColor"><circle r="2"/></svg>'
        );
    });

    test('numeric size becomes a px width/height pair', () => {
        expect(svgString('string-alpha', { size: 32 })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32px" height="32px" fill="currentColor"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('string size passes through untouched', () => {
        expect(svgString('string-alpha', { size: '2em' })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="2em" height="2em" fill="currentColor"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('fill option replaces the default currentColor', () => {
        expect(svgString('string-alpha', { fill: '#ff0000' })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="#ff0000"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('className is rendered after the fixed attributes', () => {
        expect(svgString('string-alpha', { className: 'icon-lg' })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" class="icon-lg"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('extra attributes render last in object key order', () => {
        expect(svgString('string-alpha', { attributes: { 'aria-hidden': 'true', 'data-x': '1' } })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" data-x="1"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('attribute values escape & first, then quotes', () => {
        // 'a"b&c' → & becomes &amp; BEFORE " becomes &quot; (no double escape)
        expect(svgString('string-alpha', { attributes: { title: 'a"b&c' } })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" title="a&quot;b&amp;c"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('unknown names fall back to the question-mark glyph (never throw)', () => {
        // FALLBACK contract (svg-string.ts FALLBACK_ENTRY): registry miss →
        // ICON_QUESTION geometry (Lucide help-curve + dot) on the shared
        // wrapper. This file never imports icons.ts, so the fallback CANNOT
        // come from the registry — it is the definitions.ts constant directly.
        const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
        expect(svgString('string-missing')).toBe(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" ${S}/><path d="M12 17h.01" ${S}/></svg>`
        );
    });

    test('the fallback still applies options (size/fill flow through)', () => {
        const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
        expect(svgString('string-missing', { size: 24, fill: '#ff0000' })).toBe(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24px" height="24px" fill="#ff0000"><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" ${S}/><path d="M12 17h.01" ${S}/></svg>`
        );
    });

    test('non-string names render an empty string', () => {
        // TYPE guard, not a name lookup: svgRegistry(non-string) would return
        // the whole registry map — non-strings bail before the fallback
        expect(svgString(undefined as any)).toBe('');
        expect(svgString(null as any)).toBe('');
    });
});

describe('Testing svgDataUri', () => {
    test('wraps the exact svg output in a data:image/svg+xml URI', () => {
        expect(svgDataUri('string-alpha')).toBe(
            `data:image/svg+xml,${encodeURIComponent(ALPHA_DEFAULT)}`
        );
    });

    test('options flow through to the encoded markup', () => {
        const uri = svgDataUri('string-alpha', { size: 48 });
        // The px size must survive URI encoding (digits, letters are unescaped)
        expect(uri).toContain(encodeURIComponent('width="48px"'));
        expect(uri).toContain(encodeURIComponent('height="48px"'));
    });
});
