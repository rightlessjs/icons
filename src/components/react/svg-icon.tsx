/**
 * svg-icon — the shared React shell every built-in icon component renders
 * through, plus the `icon()` tagging factory, the quadrant-composition
 * contract, and SvgIcon for registry-driven rendering of ANY registered icon.
 *
 * DESIGN CONTRACT (the proven stroke-family shell of the chat-assistant
 * icon family — IconBase.tsx moved into this package, and
 * distribution/chat-assistant/src/icons now re-exports it):
 *   - every icon draws on the same 24×24 grid with stroke-only geometry —
 *     no fills at the shell level (brand marks override per-element, see
 *     ../svg/definitions.ts fillPath)
 *   - strokeWidth 2, round caps + joins: any two icons sit side by side and
 *     read as one family
 *   - color is NEVER baked in: stroke="currentColor" inherits the text color
 *     of the surrounding control
 *   - decorative-by-default accessibility: aria-hidden + focusable=false —
 *     controls carry their own labels; a consumer promoting an icon to
 *     meaningful content overrides via spread props (applied AFTER defaults)
 *   - data-icon carries the machine name — the stable test/integration hook
 *     (svg[data-icon="close"])
 *
 * MARKUP PIPELINE: geometry arrives as the raw inner-SVG definition string
 * (../svg/definitions.ts — single source of truth shared with the string
 * layer) and is injected via dangerouslySetInnerHTML. Content is
 * developer-authored markup inside the package — it IS markup, not text;
 * escaping it would break the icon. A consumer cannot override it (it is
 * applied after the props spread) — identity geometry is not a prop.
 *
 * TREE-SHAKING: this module has no side effects; per-icon components live in
 * ./icons.tsx and pull only the definition constants they render. The icon()
 * factory below closes over exactly the ONE constant its call site passes —
 * tagging adds no registry dependency and no module-wide definitions import.
 * The only geometry import here is ICON_QUESTION, referenced directly by the
 * SvgIcon unknown-name fallback (constant, not registry — the same
 * tree-shaking rationale as svg-string.ts FALLBACK_ENTRY).
 *
 * QUADRANT COMPOSITION (spec: tasks/rightless-icons-quadrant-composition.md):
 *   Every built-in component accepts four optional quadrant props, in element
 *   OR component-reference form:
 *       <CloseIcon topRight={<PlusIcon />} />      element form
 *       <CloseIcon topRight={PlusIcon} />          component-reference form
 *   The composite renders ONE flat <svg>: base geometry in its own <g>, then
 *   each present quadrant as a <g transform> overlay. Fixed placement — a
 *   12×12 quadrant of the 24×24 grid, scale(0.5); transform lists apply
 *   left-to-right (point → scale → translate):
 *       topLeft      transform="scale(0.5)"                   x 0–12,  y 0–12
 *       topRight     transform="translate(12 0) scale(0.5)"   x 12–24, y 0–12
 *       bottomLeft   transform="translate(0 12) scale(0.5)"   x 0–12,  y 12–24
 *       bottomRight  transform="translate(12 12) scale(0.5)"  x 12–24, y 12–24
 *   Paint order with multiple quadrants: topLeft → topRight → bottomLeft →
 *   bottomRight (later = on top). Child geometry comes from the component's
 *   STATIC tags (iconName/iconContent, set once by icon()) — never a registry
 *   lookup, so quadrants survive tree-shaking (importing a React component
 *   does NOT register its name; a registry miss would silently drop the
 *   quadrant). Untagged functions/elements in a quadrant prop skip that
 *   quadrant silently — the whole path never throws (same contract as
 *   SvgIcon's unknown names).
 *
 * QUADRANT CAVEATS (documented, deliberately NOT special-cased):
 *   - STROKE: 0.5× scale renders the overlay's 2px family stroke at 1px
 *     effective. NO automatic compensation — consumers needing visual parity
 *     author pre-thickened overlay geometry themselves.
 *   - CLIPPING: none. Round-cap overshoot (~1px, definitions.ts GEOMETRY
 *     NOTE) can bleed past the quadrant boundary.
 *   - CUSTOM viewBox: the transform is applied as-is; the 0.5×/quadrant math
 *     assumes the shared 24×24 grid, so an overlay authored on another
 *     viewBox maps into the quadrant proportionally (possibly offset).
 *   - NO NESTING: a quadrant child's OWN quadrant props are ignored (only its
 *     static tag geometry is used) — composites do not nest.
 *   - data-icon stays the BASE name (composite identity is the call site;
 *     nothing new is registered), and the shell contract (viewBox, size,
 *     stroke defaults, a11y defaults, spread-props-override-last) is
 *     unchanged in the composite path.
 *   - Zero quadrant props → output is byte-identical to the pre-quadrant
 *     shell (content injected straight into the <svg>, no <g> wrapper).
 */
import React from 'react';
import { isFunction, isInvalid, isString } from '@presource/core';
import { svgRegistry } from '../svg/svg-registry';
import { ICON_QUESTION } from '../svg/definitions';

/**
 * Props accepted by every icon component: `size` is the edge of the square
 * box (width + height stay locked — icons draw on a square grid); number →
 * px, string → verbatim CSS ('1em' scales with font size). The four optional
 * quadrant keys (QuadrantProps — none collide with React.SVGProps names)
 * compose overlays into this icon; everything else forwards onto the <svg>
 * element AFTER the defaults (className for styledComponent composition,
 * data hooks, a11y overrides, event handlers…).
 */
export type IconProps = Omit<React.SVGProps<SVGSVGElement>, 'children'> & {
    size?: number | string;
} & QuadrantProps;

/**
 * A quadrant child in either accepted form: a component REFERENCE
 * (<CloseIcon topRight={PlusIcon} />) or an ELEMENT
 * (<CloseIcon topRight={<PlusIcon />} />). Normalization treats both alike —
 * the element contributes its .type.
 */
export type QuadrantChild = React.FC<IconProps> | React.ReactElement<IconProps>;

/**
 * The four fixed quadrant overlays of the 24×24 grid (see the QUADRANT
 * COMPOSITION note in this file's header for the transform table and paint
 * order). Destructured out of the props by IconBase — they are never spread
 * onto the DOM <svg>.
 */
export type QuadrantProps = {
    topLeft?: QuadrantChild;
    topRight?: QuadrantChild;
    bottomLeft?: QuadrantChild;
    bottomRight?: QuadrantChild;
};

// IconBase props add the machine name (data-icon hook), the raw inner SVG
// markup, and an optional non-default coordinate system.
export type IconBaseProps = IconProps & {
    name: string;
    content: string;
    viewBox?: string;
};

/**
 * Static tags carried by every built-in component: the registry name and the
 * geometry constant it renders. Set ONCE at module load by icon() — pure
 * data, no registry touch, no render-time side effect. SvgIcon deliberately
 * carries NO tags (its name is a runtime prop, not static identity).
 */
export type TaggedIconComponent = React.FC<IconProps> & {
    iconName: string;
    iconContent: string;
};

/**
 * Quadrant placement table (spec §3.4) — EXACT transform strings, pinned by
 * quadrant.test.tsx. A quadrant is the 12×12 region of the 24×24 grid;
 * scale(0.5) maps [0,24] → [0,12]; transform lists apply left-to-right
 * (point → scale → translate). Key order of QUADRANT_ORDER = paint order
 * (TL → TR → BL → BR, later = on top).
 */
const QUADRANT_ORDER = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const;
const QUADRANT_TRANSFORMS: { [key in (typeof QUADRANT_ORDER)[number]]: string } = {
    topLeft: 'scale(0.5)',
    topRight: 'translate(12 0) scale(0.5)',
    bottomLeft: 'translate(0 12) scale(0.5)',
    bottomRight: 'translate(12 12) scale(0.5)',
};

/**
 * Quadrant-child normalization (spec §3.3) — resolve one child (function OR
 * element) to its static tag geometry:
 *   function            → the function itself
 *   element             → its component type (.type)
 *   carries iconContent:string → that content
 *   otherwise (untagged FC, exotic element, string, null…) → undefined
 * The caller skips undefined quadrants silently — never throws, consistent
 * with SvgIcon's unknown-name contract.
 */
const resolveQuadrantContent = (child: QuadrantChild): string | undefined => {
    if (isInvalid(child)) return undefined;
    const component: unknown = isFunction(child)
        ? child
        : React.isValidElement(child)
          ? child.type
          : undefined;
    if (isInvalid(component)) return undefined;
    const content = (component as TaggedIconComponent).iconContent;
    return isString(content) ? content : undefined;
};

// Default box edge — 16px square, matching the chat-assistant icon family
// this shell mirrors. Pass size="1em" for text-relative sizing.
const DEFAULT_SIZE = 16;
// Default coordinate system — the 24×24 grid every built-in draws on
const DEFAULT_VIEW_BOX = '0 0 24 24';

export const IconBase = ({
    name,
    content,
    viewBox = DEFAULT_VIEW_BOX,
    size = DEFAULT_SIZE,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    ...svgProps
}: IconBaseProps) => {
    // The four quadrant keys are destructured OUT of svgProps — they cannot
    // reach the <svg> spread, so they never leak as DOM attributes.
    const quadrants: QuadrantProps = { topLeft, topRight, bottomLeft, bottomRight };
    // Path selector (spec §4.1/§4.2): ANY of the four keys DEFINED takes the
    // composite path — even one that later resolves to nothing (an untagged
    // child still moves the base into its own <g>). All four absent/
    // undefined → the byte-identical legacy render below.
    const hasQuadrantProps = QUADRANT_ORDER.some((key) => !isInvalid(quadrants[key]));

    if (!hasQuadrantProps) {
        return (
            <svg
                width={size}
                height={size}
                viewBox={viewBox}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
                data-icon={name}
                {...svgProps}
                // Applied AFTER the props spread — the icon's geometry cannot be
                // swapped through props (see MARKUP PIPELINE note)
                dangerouslySetInnerHTML={{ __html: content }}
            />
        );
    }

    // Composite path: React cannot mix dangerouslySetInnerHTML with children
    // on one element, so the base geometry moves into its own <g> and each
    // resolved quadrant follows as a positioned <g transform> overlay. Shell
    // attributes are UNCHANGED (keep in sync with the legacy branch above —
    // the shell contract is pinned for composites by quadrant.test.tsx), and
    // data-icon stays the BASE name.
    return (
        <svg
            width={size}
            height={size}
            viewBox={viewBox}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            data-icon={name}
            {...svgProps}
        >
            <g dangerouslySetInnerHTML={{ __html: content }} />
            {QUADRANT_ORDER.map((key) => {
                const child = quadrants[key];
                if (isInvalid(child)) return null;
                const overlay = resolveQuadrantContent(child);
                // Untagged / exotic child → that quadrant renders nothing
                if (isInvalid(overlay)) return null;
                return (
                    <g
                        key={key}
                        transform={QUADRANT_TRANSFORMS[key]}
                        dangerouslySetInnerHTML={{ __html: overlay }}
                    />
                );
            })}
        </svg>
    );
};

/**
 * icon — side-effect-free factory producing ONE tagged built-in component:
 * renders <IconBase name content {...props} /> and carries the static
 * iconName/iconContent tags (see TaggedIconComponent). The call site passes
 * exactly its OWN ICON_* constant, preserving the tree-shaking contract —
 * importing one component drags in one geometry string and this factory.
 */
export const icon = (name: string, content: string): TaggedIconComponent =>
    Object.assign((props: IconProps) => <IconBase name={name} content={content} {...props} />, {
        iconName: name,
        iconContent: content,
    });

/**
 * SvgIcon — renders ANY registered icon by name (the React counterpart of
 * svgString). Reads the LIVE registry per render, so icons registered at
 * runtime via createSvg render without a dedicated component. Carries NO
 * static tags (name is a runtime prop) but accepts quadrant props for free
 * (IconProps includes QuadrantProps; they forward through to IconBase).
 *
 * Guard order matters: svgRegistry(non-string) would return the ENTIRE
 * registry map (see EDGE CASE in ../svg/svg-registry.ts), so the name is
 * string-checked before lookup. Unknown STRING names render the QUESTION-MARK
 * FALLBACK (ICON_QUESTION referenced directly — never the registry; the
 * 'question' factory may not have survived tree-shaking) with data-icon
 * flipped to 'question' so the fallback carries its own identity. Non-string
 * names still render null (never throws).
 */
export type SvgIconProps = IconProps & { name: string };

export const SvgIcon = ({ name, ...svgProps }: SvgIconProps) => {
    if (!isString(name)) return null;
    const entry = svgRegistry(name);
    // Unknown name → question-mark fallback on the shared 24×24 shell
    if (isInvalid(entry)) {
        return (
            <IconBase name="question" content={ICON_QUESTION} viewBox={DEFAULT_VIEW_BOX} {...svgProps} />
        );
    }
    return <IconBase name={name} content={entry.content} viewBox={entry.viewBox} {...svgProps} />;
};
