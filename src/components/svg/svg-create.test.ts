/**
 * svg-create.test.ts — deterministic tests for the createSvg factory.
 *
 * KEY BEHAVIORS:
 *   1. createSvg registers the definition (reachable via svgRegistry) AND
 *      returns a factory bound to the name.
 *   2. The factory re-reads the registry on every call → re-registering the
 *      same name is reflected by factories created EARLIER (last wins).
 *   3. Custom viewBox defaults to '0 0 24 24'.
 *
 * This file only registers its own entries — it never imports icons.ts.
 */
import { svgRegistry } from './svg-registry';
import { createSvg } from './svg-create';

describe('Testing createSvg', () => {
    test('registers the definition and returns a working factory', () => {
        const alpha = createSvg('create-alpha', '<path d="M1 1 L 2 2"/>');
        // Registry entry matches the arguments
        expect(svgRegistry('create-alpha')).toEqual({
            content: '<path d="M1 1 L 2 2"/>',
            viewBox: '0 0 24 24'
        });
        // Factory output is the exact standalone svg string
        expect(alpha()).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M1 1 L 2 2"/></svg>'
        );
    });

    test('custom viewBox is stored and rendered', () => {
        const tiny = createSvg('create-tiny', '<circle r="2"/>', '0 0 8 8');
        expect(svgRegistry('create-tiny')?.viewBox).toBe('0 0 8 8');
        expect(tiny()).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="1em" height="1em" fill="currentColor"><circle r="2"/></svg>'
        );
    });

    test('factory accepts rendering options', () => {
        const alpha = createSvg('create-options', '<path d="M0 0"/>');
        expect(alpha({ size: 48, className: 'big' })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48px" height="48px" fill="currentColor" class="big"><path d="M0 0"/></svg>'
        );
    });

    test('re-registration is reflected by factories created earlier', () => {
        const first = createSvg('create-dup', '<path d="M1 1"/>');
        // Same name registered again with new content — last wins
        createSvg('create-dup', '<path d="M9 9"/>');
        expect(svgRegistry('create-dup')).toEqual({
            content: '<path d="M9 9"/>',
            viewBox: '0 0 24 24'
        });
        // The factory created BEFORE re-registration renders the NEW content
        expect(first()).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M9 9"/></svg>'
        );
    });

    test('factory renders per-call options without mutating the registry', () => {
        const alpha = createSvg('create-percall', '<rect/>');
        expect(alpha({ size: 10 })).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="10px" height="10px" fill="currentColor"><rect/></svg>'
        );
        // The registry entry is unchanged — options are call-scoped
        expect(svgRegistry('create-percall')).toEqual({ content: '<rect/>', viewBox: '0 0 24 24' });
    });
});
