/**
 * svg-registry — named storage for SVG icon definitions.
 *
 * BACKING: `objectRegistry` from @presource/core
 * (packages/presource/core/src/object/registry.ts) — a polymorphic accessor
 * over a plain object. Behaviors relied on here (verified against
 * registry.test.ts in that package):
 *   svgRegistry('name')              → get the stored SvgStructure
 *   svgRegistry('name', structure)   → set one entry (returns the accessor)
 *   svgRegistry({ name: structure }) → bulk set via shallow update
 *   svgRegistry()                    → the raw map { name: SvgStructure }
 *   svgRegistry(({ each }) => ...)   → iterate every entry
 *
 * EDGE CASE: calling `svgRegistry(undefined)` returns the WHOLE registry
 * (typeSwitch `default` branch) — consumers must guard non-string names
 * before calling. svg-string.ts does this via `isString(name)` before lookup.
 *
 * WHY MODULE-LEVEL SINGLETON: icon definitions are static immutable strings;
 * one shared registry keeps every createSvg call across the app idempotent
 * (re-registering the same name simply overwrites the entry).
 *
 * PURE JS/TS: the registry stores plain strings only — no React nodes, no
 * DOM references — so the same definitions serialize to any target
 * (HTML innerHTML, standalone .svg files, data URIs, email templates).
 */
import { objectRegistry } from '@presource/core';

/** The value stored for every registered icon name. */
export type SvgStructure = {
    /** Inner SVG markup (everything between <svg> and </svg>), e.g. `<path d="..."/>`. */
    content: string;
    /** The SVG viewBox, e.g. '0 0 24 24'. Preserves the icon's coordinate system. */
    viewBox: string;
};

/** Shape of the raw registry map: icon name → definition. */
export type SvgMap = { [name: string]: SvgStructure };

/**
 * Full accessor type for the svg registry, mirroring objectRegistry's
 * polymorphic overloads but typed against SvgStructure.
 */
export type SvgRegistryAccessor = {
    (name: string, structure: SvgStructure): SvgRegistryAccessor;
    (name: string): SvgStructure | undefined;
    (updates: Partial<SvgMap>): SvgRegistryAccessor;
    (): SvgMap;
    (handler: (handler: {
        each: (callback: (data: { key: string; value: SvgStructure; index: number; object: SvgMap }) => any) => any;
    }) => any): any;
};

/**
 * The shared svg registry. Kept untyped at creation (objectRegistry is
 * `any`-valued) then annotated with the typed accessor surface above.
 */
export const svgRegistry = objectRegistry() as SvgRegistryAccessor;

// Default coordinate system shared by svg-string.ts (lookup fallback) and
// svg-create.ts (creation default). 24×24 matches the built-in icon set.
export const DEFAULT_VIEW_BOX = '0 0 24 24';
