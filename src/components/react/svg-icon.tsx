/**
 * svg-icon — the shared React shell every built-in icon component renders
 * through, plus SvgIcon for registry-driven rendering of ANY registered icon.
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
 * ./icons.tsx and pull only the definition constants they render.
 */
import React from 'react';
import { isInvalid, isString } from '@presource/core';
import { svgRegistry } from '../svg/svg-registry';

/**
 * Props accepted by every icon component: `size` is the edge of the square
 * box (width + height stay locked — icons draw on a square grid); number →
 * px, string → verbatim CSS ('1em' scales with font size). Everything else
 * forwards onto the <svg> element AFTER the defaults (className for
 * styledComponent composition, data hooks, a11y overrides, event handlers…).
 */
export type IconProps = Omit<React.SVGProps<SVGSVGElement>, 'children'> & {
    size?: number | string;
};

// IconBase props add the machine name (data-icon hook), the raw inner SVG
// markup, and an optional non-default coordinate system.
export type IconBaseProps = IconProps & {
    name: string;
    content: string;
    viewBox?: string;
};

// Default box edge — 16px square, matching the chat-assistant icon family
// this shell mirrors. Pass size="1em" for text-relative sizing.
const DEFAULT_SIZE = 16;
// Default coordinate system — the 24×24 grid every built-in draws on
const DEFAULT_VIEW_BOX = '0 0 24 24';

export const IconBase = ({ name, content, viewBox = DEFAULT_VIEW_BOX, size = DEFAULT_SIZE, ...svgProps }: IconBaseProps) => (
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

/**
 * SvgIcon — renders ANY registered icon by name (the React counterpart of
 * svgString). Reads the LIVE registry per render, so icons registered at
 * runtime via createSvg render without a dedicated component.
 *
 * Guard order matters: svgRegistry(non-string) would return the ENTIRE
 * registry map (see EDGE CASE in ../svg/svg-registry.ts), so the name is
 * string-checked before lookup; unknown names render nothing instead of an
 * empty <svg> shell (never throws).
 */
export type SvgIconProps = IconProps & { name: string };

export const SvgIcon = ({ name, ...svgProps }: SvgIconProps) => {
    if (!isString(name)) return null;
    const entry = svgRegistry(name);
    if (isInvalid(entry)) return null;
    return <IconBase name={name} content={entry.content} viewBox={entry.viewBox} {...svgProps} />;
};
