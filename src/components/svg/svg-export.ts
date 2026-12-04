/**
 * svg-export — bulk SVG export for the registry.
 *
 * THE EXPORT GUARANTEE: every registered icon is SVG-exportable. Calling
 * `svgExport()` with no arguments exports ALL registered icons; passing
 * names exports a subset. Output shape is always a flat
 * { name: standaloneSvgString } map — trivially serializable to JSON or
 * writable to individual .svg files.
 *
 * SELECTION RULES:
 *   svgExport()                      → every registered icon (registration order)
 *   svgExport('close')               → single-icon map { close: '…' }
 *   svgExport(['a', 'missing', 'b']) → unknown names are SKIPPED silently
 *                                      (filter via isValid on the registry
 *                                      lookup) so one bad key never breaks a
 *                                      bulk export run
 *
 * The same SvgOptions are applied to every exported icon (identical size /
 * fill / attributes across the batch).
 */
import { arrayEnsures, isValid, objectCreate, toString } from '@presource/core';
import { svgRegistry } from './svg-registry';
import { svgString } from './svg-string';
import type { SvgOptions } from './svg-string';

/** { icon name → standalone SVG markup } — the shape of every export. */
export type SvgExportMap = { [name: string]: string };

/**
 * Exports registered icons as a { name: svgString } map.
 *
 * @param names   - Optional single name or list of names; omitted exports all
 * @param options - Rendering options applied to every exported icon
 */
export const svgExport = (names?: string | string[], options?: SvgOptions): SvgExportMap => {
    // Full export: collect every key in registration order via the registry's
    // each handler (objectRegistry handler branch — see svg-registry.ts)
    const collected: string[] = [];
    if (isValid(names)) {
        // arrayEnsures: string → [string], array → as-is (normalization only)
        arrayEnsures(names).forEach((name) => {
            collected.push(toString(name));
        });
    } else {
        svgRegistry(({ each }) => {
            each(({ key }) => {
                collected.push(toString(key));
            });
        });
    }

    // Skip names that are not registered — a bulk export never throws
    const existing = collected.filter((name) => isValid(svgRegistry(name)));

    // objectCreate(keys, valueCallback) → { [key]: svgString(key, options) }
    // (packages/presource/core/src/object/create.ts — callback receives
    // { value: keyElement, index })
    return objectCreate(existing, ({ value }) => svgString(toString(value), options)) as SvgExportMap;
};
