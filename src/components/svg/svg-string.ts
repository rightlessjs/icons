/**
 * svg-string — renders a registered icon into standalone SVG markup.
 *
 * OUTPUT CONTRACT (deterministic attribute order, critical for tests):
 *   <svg xmlns viewBox width height fill [class] [extra attributes…]>content</svg>
 *
 * - `xmlns` is always included so the output is a valid STANDALONE .svg file
 *   (writable to disk, fetchable as an image) and harmless when inlined.
 * - `size` normalization: number → `${n}px` (e.g. 24 → "24px"), string →
 *   verbatim ("2em", "100%"), missing → '1em' (scales with font size).
 *   width and height are always kept in sync from the same value.
 * - `fill` defaults to 'currentColor' so inline usage inherits text color;
 *   a standalone file with currentColor renders black, which is the expected
 *   default there.
 * - `attributes` allows arbitrary extra attributes (aria-*, data-*, stroke
 *   overrides). Values are escaped for `&` and `"` in that order so escaped
 *   entities are not double-escaped.
 *
 * NOTE: constants like EMPTY_STRING listed in the presource docs do NOT
 * exist in the installed @presource/core (constants/index.ts is empty —
 * verified at runtime), so empty strings are declared locally here.
 */
import { isInvalid, isNumber, isObject, isString, objectEach, objectEnsures, toString } from '@presource/core';
import { svgRegistry, DEFAULT_VIEW_BOX } from './svg-registry';
import type { SvgStructure } from './svg-registry';
import { ICON_QUESTION } from './definitions';

/** Options accepted by svgString / svgDataUri / createSvg factories / svgExport. */
export type SvgOptions = {
    /** Icon size: number → px, string → verbatim (default '1em'). Applied to width and height. */
    size?: string | number;
    /** SVG fill attribute (default 'currentColor'). */
    fill?: string;
    /** Shorthand for the class attribute. */
    className?: string;
    /** Arbitrary extra attributes merged in last (per-key order). */
    attributes?: { [key: string]: string };
};

// Local empty-string constant — @presource/core has no EMPTY_STRING export
// (packages/presource/core/src/constants/index.ts is empty; verified at runtime)
const EMPTY_STRING = '';

// Fallbacks applied when the corresponding option is missing/invalid
const DEFAULT_SIZE = '1em';
const DEFAULT_FILL = 'currentColor';

// UNKNOWN-NAME FALLBACK — every string name the registry does not know
// renders the question-mark glyph instead of ''. The geometry is referenced
// DIRECTLY from definitions.ts (a pure constant): registry membership depends
// on which modules survive tree-shaking (see ../svg/icons.ts REGISTRY
// COUPLING), so the fallback must NOT rely on the 'question' factory having
// run. The registry itself stays pure — svgRegistry(unknown) still returns
// undefined (pinned by svg-registry.test.ts); the fallback lives HERE.
const FALLBACK_ENTRY: SvgStructure = { content: ICON_QUESTION, viewBox: DEFAULT_VIEW_BOX };

/**
 * Escapes an attribute VALUE for safe embedding in a double-quoted attribute.
 * `&` must be escaped BEFORE `"` so the entities introduced here are not
 * themselves re-escaped (order is the correctness contract, not style).
 *
 * Global-regex replace instead of replaceAll: the shared root tsconfig lib
 * stops at es2015 (tsconfig.json line 14) and String.replaceAll needs es2021.
 */
const escapeAttributeValue = (value: string): string =>
    value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/**
 * Normalizes the `size` option into a width/height attribute string.
 * Numbers are assumed to be pixels; strings pass through untouched;
 * missing/invalid values fall back to '1em' (scales with font size).
 */
const resolveSize = (size?: string | number): string => {
    if (isInvalid(size)) return DEFAULT_SIZE;
    if (isNumber(size)) return `${size}px`;
    if (isString(size)) return size;
    return DEFAULT_SIZE;
};

/**
 * Renders the registered icon `name` as a full standalone SVG string.
 *
 * - Unknown STRING names render the question-mark fallback (ICON_QUESTION on
 *   the shared 24×24 shell — see FALLBACK_ENTRY) so any name-based lookup
 *   always yields usable markup (never throws).
 * - Non-string names return EMPTY_STRING: that is a TYPE guard, not a name
 *   lookup (svgRegistry(non-string) would return the whole registry map).
 * - Custom rendering (stroke color, aria labels, …) goes through
 *   `options.attributes`, which always win because they are emitted last.
 */
export const svgString = (name: string, options?: SvgOptions): string => {
    // Guard BEFORE registry access: svgRegistry(non-string) would return the
    // entire registry map (see EDGE CASE in svg-registry.ts)
    if (!isString(name)) return EMPTY_STRING;

    // Registry miss → question-mark fallback entry (same shell, same options)
    const registered = svgRegistry(name);
    const entry: SvgStructure = isInvalid(registered) ? FALLBACK_ENTRY : registered;

    // options may be undefined — objectEnsures coerces it to a plain object
    const { size, fill, className, attributes } = objectEnsures(options);

    // Attributes assembled in fixed order (see OUTPUT CONTRACT above)
    const parts: string[] = [
        'xmlns="http://www.w3.org/2000/svg"',
        `viewBox="${escapeAttributeValue(toString(entry.viewBox))}"`,
        `width="${resolveSize(size)}"`,
        `height="${resolveSize(size)}"`,
        `fill="${escapeAttributeValue(toString(fill ?? DEFAULT_FILL))}"`
    ];

    // class shorthand sits right after the fixed attributes
    if (isString(className)) parts.push(`class="${escapeAttributeValue(className)}"`);

    // Extra attributes last → they override nothing structurally but signal
    // clear precedence for consumers scanning the markup.
    // isObject guard: attributes is undefined when no options were passed and
    // objectEach(undefined, …) throws "Cannot convert undefined or null to
    // object" (objectEach does a raw Object.keys on its first argument)
    if (isObject(attributes)) {
        objectEach(attributes, ({ key, value }) => {
            parts.push(`${key}="${escapeAttributeValue(toString(value))}"`);
        });
    }

    // Content is developer-authored SVG markup — interpolated verbatim (it IS
    // markup, not text; escaping it would break the icon)
    return `<svg ${parts.join(' ')}>${entry.content}</svg>`;
};

/**
 * Renders the registered icon as a `data:` URI — immediately usable in CSS
 * (`background-image: url(...)`) or as an <img> src without extra files.
 * encodeURIComponent escapes every character that is unsafe inside a URI.
 */
export const svgDataUri = (name: string, options?: SvgOptions): string =>
    `data:image/svg+xml,${encodeURIComponent(svgString(name, options))}`;

// Re-exported for convenience so svg-create/svg-export consumers reach the
// default through the same module that owns rendering
export { DEFAULT_VIEW_BOX };
