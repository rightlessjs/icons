/**
 * quadrant.test.tsx — deterministic tests for the quadrant-composition
 * contract (spec: tasks/rightless-icons-quadrant-composition.md §6).
 *
 * CONTRACTS PINNED, ALL EXACT:
 *   1. COMPOSITE MARKUP — one flat <svg>; base geometry in its own <g>, then
 *      one <g transform> per present quadrant with the §3.4 transform strings
 *      in TL→TR→BL→BR paint order. Probe-serialized pins (offscreen <svg>,
 *      same pattern as icons.test.tsx) plus a serializer-independent
 *      hardcoded spot check.
 *   2. BOTH CHILD FORMS — component reference (topRight={PlusIcon}) and
 *      element (topRight={<PlusIcon />}) produce byte-identical markup.
 *   3. NO-QUADRANT REGRESSION — every map entry without quadrant props still
 *      renders exactly its definition constant, with NO <g> wrapper (the
 *      pre-quadrant shell is untouched).
 *   4. TAG INTEGRITY — every svgIconComponents entry carries iconName ===
 *      its key and iconContent === the matching definition constant;
 *      SvgIcon carries no tags.
 *   5. SKIP-AND-HYGIENE — untagged children (FC, exotic element, null) skip
 *      their quadrant silently (base still renders, nothing throws); the four
 *      quadrant keys never leak onto the <svg> element.
 *   6. SHELL CONTRACT ON COMPOSITES — data-icon stays the BASE name; viewBox,
 *      default 16px size, stroke defaults, a11y defaults and spread-props
 *      override-last are unchanged in the composite path.
 */
import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, test } from 'vitest';
// React layer under test — via its own barrel so the test pins the exports
import {
    ArrowRightIcon,
    CheckIcon,
    CloseIcon,
    MinusIcon,
    PlusIcon,
    SvgIcon,
    svgIconComponents,
} from './index';
import type { IconProps, QuadrantChild } from './index';
import { createSvg } from '../svg/svg-create';
import * as defs from '../svg/definitions';

// Offscreen probe — same pattern as icons.test.tsx: serializes a raw
// definition string through the SAME DOM machinery (innerHTML setter →
// parser → getter) the components render through, so expected and actual
// markup compare post-normalization (`<path/>` reads back as `<path></path>`).
const probe = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
const serialized = (markup: string): string => {
    probe.innerHTML = markup;
    return probe.innerHTML;
};

// Definition constants keyed by registry name — camelCase → SCREAMING_SNAKE
// conversion, kept in lockstep with icons.test.tsx (a missing constant fails
// the tag-integrity pin below because iconContent is always a string).
const definitions: Record<string, string> = Object.fromEntries(
    Object.keys(svgIconComponents).map((name) => [
        name,
        (defs as Record<string, string>)[
            `ICON_${name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toUpperCase()}`
        ],
    ])
);

// The shared per-element presentation block every strokePath geometry
// carries (definitions.ts STROKE) — mirrors the icons.test.tsx spot checks.
const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

describe('quadrant composition', () => {
    it('composites base + topRight overlay into ONE flat svg (element form)', () => {
        const { container } = render(<CloseIcon topRight={<PlusIcon />} />);
        const svg = container.querySelector('svg') as SVGSVGElement;
        // Base moves into its own <g>; the overlay follows with the §3.4 TR
        // transform — probe-serialized so the comparison is post-normalization
        expect(svg.innerHTML).toBe(
            `<g>${serialized(defs.ICON_CLOSE)}</g>` +
                `<g transform="translate(12 0) scale(0.5)">${serialized(defs.ICON_PLUS)}</g>`
        );
    });

    test('serializer-independent composite spot check (hardcoded post-serialization shape)', () => {
        // Hardcoded expected innerHTML (explicit element closes) — independent
        // of the probe above and of the definition constants, pinning the
        // composite pipeline end to end. Also pins: one flat <svg> root.
        const { container } = render(<CloseIcon topRight={<PlusIcon />} />);
        const svg = container.querySelector('svg') as SVGSVGElement;
        expect(svg.innerHTML).toBe(
            `<g><path d="M6 6l12 12M18 6L6 18" ${S}></path></g>` +
                `<g transform="translate(12 0) scale(0.5)"><path d="M12 5v14M5 12h14" ${S}></path></g>`
        );
        expect(container.querySelectorAll('svg').length).toBe(1);
    });

    it('component-reference form is byte-identical to element form', () => {
        const { container: elementContainer } = render(
            <CloseIcon topRight={<PlusIcon />} bottomLeft={<CheckIcon />} />
        );
        const { container: referenceContainer } = render(
            <CloseIcon topRight={PlusIcon} bottomLeft={CheckIcon} />
        );
        const elementSvg = elementContainer.querySelector('svg') as SVGSVGElement;
        const referenceSvg = referenceContainer.querySelector('svg') as SVGSVGElement;
        expect(referenceSvg.innerHTML).toBe(elementSvg.innerHTML);
        // Exact pin for the shared markup (TR + BL overlays over the base)
        expect(elementSvg.innerHTML).toBe(
            `<g>${serialized(defs.ICON_CLOSE)}</g>` +
                `<g transform="translate(12 0) scale(0.5)">${serialized(defs.ICON_PLUS)}</g>` +
                `<g transform="translate(0 12) scale(0.5)">${serialized(defs.ICON_CHECK)}</g>`
        );
    });

    it('all four quadrants render TL→TR→BL→BR with the exact §3.4 transforms', () => {
        const { container } = render(
            <CloseIcon
                topLeft={<PlusIcon />}
                topRight={<MinusIcon />}
                bottomLeft={<ArrowRightIcon />}
                bottomRight={<CheckIcon />}
            />
        );
        const svg = container.querySelector('svg') as SVGSVGElement;
        // Paint order = key order of the §3.4 table (later = on top): TL, TR,
        // BL, BR — each transform string pinned exactly.
        expect(svg.innerHTML).toBe(
            `<g>${serialized(defs.ICON_CLOSE)}</g>` +
                `<g transform="scale(0.5)">${serialized(defs.ICON_PLUS)}</g>` +
                `<g transform="translate(12 0) scale(0.5)">${serialized(defs.ICON_MINUS)}</g>` +
                `<g transform="translate(0 12) scale(0.5)">${serialized(defs.ICON_ARROW_RIGHT)}</g>` +
                `<g transform="translate(12 12) scale(0.5)">${serialized(defs.ICON_CHECK)}</g>`
        );
    });

    it('zero-quadrant renders stay byte-identical base geometry with no <g> wrapper', () => {
        for (const [name, IconComponent] of Object.entries(svgIconComponents)) {
            const { container, unmount } = render(React.createElement(IconComponent));
            const svg = container.querySelector(`svg[data-icon="${name}"]`) as SVGSVGElement;
            expect(svg.innerHTML).toBe(serialized(definitions[name]));
            // No composite wrapper — the legacy path injects into the <svg> itself
            expect(svg.innerHTML).not.toContain('<g');
            unmount();
        }
    });

    it('every map entry is tagged with its registry name and definition constant', () => {
        for (const [name, IconComponent] of Object.entries(svgIconComponents)) {
            expect(IconComponent.iconName).toBe(name);
            expect(IconComponent.iconContent).toBe(definitions[name]);
        }
    });

    it('SvgIcon carries no static tags (its name is a runtime prop)', () => {
        expect((SvgIcon as unknown as { iconName?: string }).iconName).toBeUndefined();
        expect((SvgIcon as unknown as { iconContent?: string }).iconContent).toBeUndefined();
    });

    it('untagged quadrant children skip silently — base still renders, nothing throws', () => {
        // Three skip flavors in one render: untagged FC, exotic element
        // (string type), and null. The props are DEFINED, so the composite
        // path still wraps the base in its own <g> — no overlay groups.
        const Untagged: React.FC<IconProps> = () => null;
        const { container } = render(
            <CloseIcon
                topLeft={Untagged}
                topRight={<span data-untagged="1" />}
                bottomLeft={null as unknown as QuadrantChild}
            />
        );
        const svg = container.querySelector('svg') as SVGSVGElement;
        expect(svg.innerHTML).toBe(`<g>${serialized(defs.ICON_CLOSE)}</g>`);
        expect(svg.innerHTML).not.toContain('transform');
    });

    it('quadrant props never leak onto the <svg> element', () => {
        const { container } = render(
            <CloseIcon
                topLeft={<PlusIcon />}
                topRight={<PlusIcon />}
                bottomLeft={<PlusIcon />}
                bottomRight={<PlusIcon />}
            />
        );
        const svg = container.querySelector('svg') as SVGSVGElement;
        // Camel-case AND kebab-case spellings — none may exist as attributes
        expect(svg.getAttribute('topLeft')).toBeNull();
        expect(svg.getAttribute('top-left')).toBeNull();
        expect(svg.getAttribute('topRight')).toBeNull();
        expect(svg.getAttribute('top-right')).toBeNull();
        expect(svg.getAttribute('bottomLeft')).toBeNull();
        expect(svg.getAttribute('bottom-left')).toBeNull();
        expect(svg.getAttribute('bottomRight')).toBeNull();
        expect(svg.getAttribute('bottom-right')).toBeNull();
        // The base <g> (first child) carries no transform of its own
        expect(svg.querySelector('g')?.getAttribute('transform')).toBeNull();
    });

    it('composite keeps the full shell contract with the BASE identity', () => {
        const { container } = render(<CloseIcon topRight={<PlusIcon />} />);
        const svg = container.querySelector('svg') as SVGSVGElement;
        // data-icon stays the BASE name — composite identity is the call site
        expect(svg.getAttribute('data-icon')).toBe('close');
        expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
        // Default box: 16px square…
        expect(svg.getAttribute('width')).toBe('16');
        expect(svg.getAttribute('height')).toBe('16');
        // …stroke family defaults…
        expect(svg.getAttribute('fill')).toBe('none');
        expect(svg.getAttribute('stroke')).toBe('currentColor');
        expect(svg.getAttribute('stroke-width')).toBe('2');
        expect(svg.getAttribute('stroke-linecap')).toBe('round');
        expect(svg.getAttribute('stroke-linejoin')).toBe('round');
        // …and decorative-only a11y defaults
        expect(svg.getAttribute('aria-hidden')).toBe('true');
        expect(svg.getAttribute('focusable')).toBe('false');
    });

    it('composite path keeps spread props overriding the shell defaults', () => {
        const { container } = render(
            <CloseIcon topRight={<PlusIcon />} size={20} aria-label="Close plus" aria-hidden={false} />
        );
        const svg = container.querySelector('svg') as SVGSVGElement;
        expect(svg.getAttribute('width')).toBe('20');
        expect(svg.getAttribute('height')).toBe('20');
        expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
        expect(svg.getAttribute('aria-label')).toBe('Close plus');
        expect(svg.getAttribute('aria-hidden')).toBe('false');
    });

    it('SvgIcon accepts quadrant props for free (registry-driven base)', () => {
        // Runtime registration — SvgIcon resolves the base through the
        // registry, the overlay through the child's static tag
        createSvg('quadrant-runtime-base', defs.ICON_CLOSE);
        const { container } = render(<SvgIcon name="quadrant-runtime-base" topRight={<PlusIcon />} />);
        const svg = container.querySelector('svg') as SVGSVGElement;
        expect(svg.getAttribute('data-icon')).toBe('quadrant-runtime-base');
        expect(svg.innerHTML).toBe(
            `<g>${serialized(defs.ICON_CLOSE)}</g>` +
                `<g transform="translate(12 0) scale(0.5)">${serialized(defs.ICON_PLUS)}</g>`
        );
    });
});
