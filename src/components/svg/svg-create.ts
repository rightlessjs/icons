/**
 * svg-create — registers a new icon definition and returns a bound generator.
 *
 * This is the primary authoring API: given raw inner-SVG markup it makes the
 * icon IMMEDIATELY USABLE (no build step, no file) and SVG-EXPORTABLE
 * (the returned factory emits standalone markup via svgString).
 *
 * The returned factory re-reads the registry on every call, so re-registering
 * the same name (e.g. duplicate imports, hot reload) is reflected everywhere
 * and is idempotent — the last registration wins.
 */
import { svgRegistry, DEFAULT_VIEW_BOX } from './svg-registry';
import { svgString } from './svg-string';
import type { SvgOptions } from './svg-string';

/** A pre-bound generator: options → standalone SVG string for one icon name. */
export type SvgFactory = (options?: SvgOptions) => string;

/**
 * Registers `content` (inner SVG markup) under `name` and returns a factory
 * bound to that name.
 *
 * @param name    - Registry key, e.g. 'close'
 * @param content - Inner SVG markup, e.g. `<path d="M6 6 L18 18"/>`
 * @param viewBox - Coordinate system (default '0 0 24 24')
 */
export const createSvg = (
    name: string,
    content: string,
    viewBox: string = DEFAULT_VIEW_BOX
): SvgFactory => {
    // Register so <name> is also reachable via svgString/svgExport directly
    svgRegistry(name, { content, viewBox });

    // Bound factory: resolves the LATEST registry entry for the name on each
    // call (see re-registration note above)
    return (options?: SvgOptions) => svgString(name, options);
};
