// Barrel for the svg icon system.
// Registry first, rendering second, factories and export on top, then the
// per-icon geometry definitions (pure data — no side effects) and the
// built-in per-icon string factories last (each /*#__PURE__*/ createSvg
// call registers its icon; unused factories tree-shake away with their
// registration).
export * from './svg-registry';
export * from './svg-string';
export * from './svg-create';
export * from './svg-export';
export * from './definitions';
export * from './icons';
