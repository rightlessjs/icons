/**
 * icons.test.tsx — deterministic tests for the React icon components.
 *
 * THREE contracts, all exact:
 *   1. FAMILY CONTRACT — every icon renders on the shared shell (24×24 grid,
 *      stroke-only currentColor geometry, width 2, round caps/joins,
 *      decorative-only a11y defaults) so any two icons sit side by side as
 *      one visual family. Mirrors the proven chat-assistant family test
 *      (distribution/chat-assistant/src/icons/icons.test.tsx).
 *   2. GEOMETRY PINS — each component's inner markup must equal its
 *      definition constant (../svg/definitions.ts), normalized through the
 *      same DOM serializer the render goes through (an offscreen <svg>
 *      probe). The definitions themselves are independently pinned by the
 *      string-layer test (../svg/icons.test.ts) with hardcoded markup, so
 *      this comparison cannot mask a geometry change.
 *   3. CONSISTENCY — the React component map (svgIconComponents) and the
 *      string factory map (svgIcons) expose the exact same registry names.
 */
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, test } from 'vitest';
// React layer under test — via its own barrel so the test pins the exports
import { IconBase, SvgIcon, svgIconComponents, getIcon, QuestionIcon, CheckIcon } from './index';
import type { IconProps } from './index';
// String layer maps + definition constants for the cross-layer pins
import { svgIcons } from '../svg/icons';
import { svgRegistry } from '../svg/svg-registry';
import { createSvg } from '../svg/svg-create';
import * as defs from '../svg/definitions';

// Offscreen probe: serializes a raw definition string through the SAME DOM
// machinery (innerHTML setter → parser → getter) the components render
// through, so expected and actual markup are compared post-normalization
// (self-closing `<path/>` reads back as `<path></path>` — verified against
// jsdom; see the hardcoded spot checks below for serializer-independent pins)
const probe = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
const serialized = (markup: string): string => {
    probe.innerHTML = markup;
    return probe.innerHTML;
};

// Definition constants keyed by registry name — ICON_CHEVRON_DOWN ←
// 'chevronDown' via camelCase → SCREAMING_SNAKE conversion. Kept in lockstep
// with svgIconComponents by the consistency test; a missing constant fails
// the geometry pin loop.
const definitions: Record<string, string> = Object.fromEntries(
    Object.keys(svgIconComponents).map((name) => [
        name,
        (defs as Record<string, string>)[
            `ICON_${name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toUpperCase()}`
        ],
    ])
);

describe('React icon components', () => {
    it('exposes a React component for every string factory name (shared registry keys)', () => {
        expect(Object.keys(svgIconComponents)).toEqual(Object.keys(svgIcons));
    });

    it('draws every icon on the shared 24x24 stroke shell with the decorative-a11y contract', () => {
        for (const [name, IconComponent] of Object.entries(svgIconComponents)) {
            const { container, unmount } = render(React.createElement(IconComponent as React.FC<IconProps>));
            const svg = container.querySelector(`svg[data-icon="${name}"]`) as SVGSVGElement;
            expect(svg).not.toBeNull();
            // Default box: 16px square…
            expect(svg.getAttribute('width')).toBe('16');
            expect(svg.getAttribute('height')).toBe('16');
            // …on the shared 24×24 drawing grid…
            expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
            // …stroke-only geometry inherited from the surrounding text color…
            expect(svg.getAttribute('fill')).toBe('none');
            expect(svg.getAttribute('stroke')).toBe('currentColor');
            expect(svg.getAttribute('stroke-width')).toBe('2');
            expect(svg.getAttribute('stroke-linecap')).toBe('round');
            expect(svg.getAttribute('stroke-linejoin')).toBe('round');
            // …and decorative-only accessibility (controls own the names).
            expect(svg.getAttribute('aria-hidden')).toBe('true');
            expect(svg.getAttribute('focusable')).toBe('false');
            unmount();
        }
    });

    it('renders each icon exactly as its definition constant (no more, no less)', () => {
        for (const [name, IconComponent] of Object.entries(svgIconComponents)) {
            const { container, unmount } = render(React.createElement(IconComponent as React.FC<IconProps>));
            const svg = container.querySelector(`svg[data-icon="${name}"]`) as SVGSVGElement;
            expect(svg.innerHTML).toBe(serialized(definitions[name]));
            unmount();
        }
    });

    it('keeps the box square when a size is passed and lets spread props override the defaults', () => {
        const { container } = render(
            <svgIconComponents.menu data-testid="menu" size={20} aria-label="Menu" aria-hidden={false} />
        );
        const svg = screen.getByTestId('menu');
        expect(svg.getAttribute('width')).toBe('20');
        expect(svg.getAttribute('height')).toBe('20');
        expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
        // Spread props land AFTER the defaults: a consumer promoting the icon
        // to meaningful content can override the decorative a11y defaults.
        expect(svg.getAttribute('aria-label')).toBe('Menu');
        expect(svg.getAttribute('aria-hidden')).toBe('false');
        expect(container).toBeTruthy();
    });

    it('accepts text-relative sizing (size="1em") for font-scaled contexts', () => {
        const { container } = render(<svgIconComponents.close data-testid="close-em" size="1em" />);
        const svg = screen.getByTestId('close-em');
        expect(svg.getAttribute('width')).toBe('1em');
        expect(svg.getAttribute('height')).toBe('1em');
        expect(container).toBeTruthy();
    });

    test('serializer-independent geometry spot checks', () => {
        // Hardcoded expected innerHTML (post-serialization shape: non-void
        // elements close explicitly) — independent of the probe above and of
        // the definition constants, pinning the render pipeline end to end.
        // Per-element presentation attributes ride along because definitions
        // are self-contained portable markup (see definitions.ts).
        const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

        const { container: closeContainer } = render(<svgIconComponents.close />);
        expect((closeContainer.querySelector('svg') as SVGSVGElement).innerHTML).toBe(
            `<path d="M6 6l12 12M18 6L6 18" ${S}></path>`
        );

        const { container: copyContainer } = render(<svgIconComponents.copy />);
        expect((copyContainer.querySelector('svg') as SVGSVGElement).innerHTML).toBe(
            `<rect x="9" y="9" width="13" height="13" rx="2" ${S}></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" ${S}></path>`
        );

        const { container: userContainer } = render(<svgIconComponents.user />);
        expect((userContainer.querySelector('svg') as SVGSVGElement).innerHTML).toBe(
            `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" ${S}></path><circle cx="12" cy="7" r="4" ${S}></circle>`
        );
    });
});

describe('SvgIcon (registry-driven rendering)', () => {
    test('renders a runtime-registered icon by name with its own viewBox', () => {
        // Register a NON-default coordinate system to prove SvgIcon uses the
        // registry entry's viewBox, not the 24×24 shell default
        createSvg('svgicon-runtime-star', '<path d="M2 2 L20 20"/>', '0 0 8 8');
        const { container } = render(<SvgIcon name="svgicon-runtime-star" data-testid="star" />);
        const svg = screen.getByTestId('star');
        expect(svg.getAttribute('viewBox')).toBe('0 0 8 8');
        expect(svg.getAttribute('data-icon')).toBe('svgicon-runtime-star');
        expect(svg.innerHTML).toBe(serialized('<path d="M2 2 L20 20"/>'));
        expect(container).toBeTruthy();
    });

    test('renders built-in definitions already populated by the factory imports', () => {
        const { container } = render(<SvgIcon name="close" />);
        const svg = container.querySelector('svg') as SVGSVGElement;
        expect(svg.getAttribute('data-icon')).toBe('close');
        expect(svg.innerHTML).toBe(serialized(defs.ICON_CLOSE));
    });

    test('unknown names render the question-mark fallback with data-icon="question"', () => {
        // FALLBACK contract (svg-icon.tsx): registry miss → ICON_QUESTION on
        // the shared shell, and data-icon flips to the fallback's OWN name so
        // the rendered svg carries its identity (never an empty <svg> shell)
        const { container } = render(<SvgIcon name="svgicon-never-registered" />);
        const svg = container.querySelector('svg') as SVGSVGElement;
        expect(svg.getAttribute('data-icon')).toBe('question');
        expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
        expect(svg.innerHTML).toBe(serialized(defs.ICON_QUESTION));
    });

    test('guards non-string names before registry access', () => {
        // svgRegistry(non-string) returns the WHOLE registry (see the EDGE
        // CASE in svg-registry.ts) — SvgIcon must bail before lookup
        const { container } = render(<SvgIcon name={undefined as unknown as string} />);
        expect(container.querySelector('svg')).toBeNull();
    });

    test('IconBase remains exported for custom shells', () => {
        expect(typeof IconBase).toBe('function');
        expect(svgRegistry('close')).toBeDefined();
        expect(defs.ICON_USER).toContain('<circle');
    });
});

describe('getIcon (name-based lookup with question fallback)', () => {
    test('hit: reference-identical to the svgIconComponents entry', () => {
        // Strongest identity proof — getIcon returns the SAME binding the map
        // holds, not a wrapper or a re-created component
        expect(getIcon('close')).toBe(svgIconComponents.close);
        expect(getIcon('braces')).toBe(svgIconComponents.braces);
        expect(getIcon('question')).toBe(svgIconComponents.question);
        expect(getIcon('check')).toBe(CheckIcon);
    });

    test('miss: unknown names resolve to QuestionIcon', () => {
        expect(getIcon('svgicon-never-registered')).toBe(QuestionIcon);
        expect(getIcon('svgicon-never-registered')).toBe(svgIconComponents.question);
    });

    test('prototype-chain names miss (own-property check)', () => {
        // objectHasKey is an OWN-property check — inherited Object.prototype
        // keys must NOT resolve through the map (they are not components)
        expect(getIcon('toString')).toBe(QuestionIcon);
        expect(getIcon('constructor')).toBe(QuestionIcon);
        expect(getIcon('hasOwnProperty')).toBe(QuestionIcon);
    });
});
