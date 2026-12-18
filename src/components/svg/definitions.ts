/**
 * definitions — SINGLE SOURCE OF TRUTH for every built-in icon's geometry.
 *
 * Each export is ONE icon's raw inner-SVG markup (everything between <svg>
 * and </svg>), named ICON_<NAME>. Both package layers consume these:
 *
 *   - svg/icons.ts  wraps each constant with createSvg() → string factories
 *                   (svgClose, svgMenu, …) + registry registration
 *   - react/icons.tsx renders each constant through IconBase → per-icon
 *                   React components (CloseIcon, MenuIcon, …)
 *
 * TREE-SHAKING CONTRACT: constants are pure top-level string values (no side
 * effects), so a bundler keeps only the ICON_* constants referenced by the
 * exports a consumer actually imports (package.json sets "sideEffects": false
 * — cross-reference: ../package.json). Registration side effects live ONLY in
 * svg/icons.ts factories, each annotated pure-for-bundlers so unused
 * factories — and their registrations — are dropped entirely.
 *
 * STYLE CONVENTION (all icons): 24×24 grid, viewBox "0 0 24 24" (the shared
 * default from svg-registry.ts — see DEFAULT_VIEW_BOX). Stroke icons draw 2px
 * rounded strokes in currentColor with fill disabled per-element; brand marks
 * (facebook, twitter, github) are solid fill shapes in currentColor. Keeping
 * presentation attributes PER-ELEMENT (not on the <svg> shell) makes every
 * definition self-contained and portable — the same markup renders standalone
 * (svgString) and inside the React shell (IconBase, whose svg-level
 * fill="none"/stroke="currentColor" is inherited-but-overridden per element).
 *
 * GEOMETRY NOTE: coordinates stay on/inside the 24 grid; strokes may extend
 * 1px past endpoints (round caps), which the viewBox still contains.
 */

// Shared presentation attributes for every stroked element (see convention note)
const STROKE = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

// Stroke path helper — one <path> carrying the shared stroke presentation
const strokePath = (d: string): string => `<path d="${d}" ${STROKE}/>`;

// Stroke circle helper
const strokeCircle = (cx: number, cy: number, r: number): string =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" ${STROKE}/>`;

// Stroke rect helper (rx = corner radius)
const strokeRect = (x: number, y: number, w: number, h: number, rx: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${STROKE}/>`;

// Fill path helper — solid brand marks in currentColor (stroke disabled so the
// 2px stroke system never outlines them)
const fillPath = (d: string): string => `<path d="${d}" fill="currentColor" stroke="none"/>`;

// ── core UI glyphs ──────────────────────────────────────────────────────────

// ✓ check mark
export const ICON_CHECK = strokePath('M4 12 L10 18 L20 6');
// ✕ close / clear — two diagonal strokes forming an ×
export const ICON_CLOSE = strokePath('M6 6l12 12M18 6L6 18');
// ＋ plus
export const ICON_PLUS = strokePath('M12 5v14M5 12h14');
// − minus
export const ICON_MINUS = strokePath('M5 12h14');
// ☰ hamburger menu — three full-width bars
export const ICON_MENU = strokePath('M3 6h18M3 12h18M3 18h18');
// ⌄ chevron pointing down
export const ICON_CHEVRON_DOWN = strokePath('M6 9l6 6 6-6');
// ⌃ chevron pointing up
export const ICON_CHEVRON_UP = strokePath('M6 15l6-6 6 6');
// ‹ chevron pointing left
export const ICON_CHEVRON_LEFT = strokePath('M15 18l-6-6 6-6');
// › chevron pointing right
export const ICON_CHEVRON_RIGHT = strokePath('M9 6l6 6-6 6');
// ⇕ unfold-less — two vertical chevrons pointing toward each other (collapse)
export const ICON_UNFOLD_LESS =
    `${strokePath('M6 7l6 4 6-4')}` +
    `${strokePath('M6 17l6-4 6 4')}`;
// → arrow pointing right (shaft + head)
export const ICON_ARROW_RIGHT = strokePath('M5 12h14M12 5l7 7-7 7');
// ← arrow pointing left (shaft + head)
export const ICON_ARROW_BACK = strokePath('M19 12H5M12 19l-7-7 7-7');

// ── edit / clipboard family ─────────────────────────────────────────────────

// ⧉ copy — front sheet + back sheet outline (Feather "copy")
export const ICON_COPY =
    `${strokeRect(9, 9, 13, 13, 2)}` +
    `${strokePath('M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1')}`;
// ✎ edit pencil (Feather "edit-2")
export const ICON_EDIT = strokePath('M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z');

// ── media / voice / transfer ────────────────────────────────────────────────

// 🎙 mic — capsule + cradle arc + stand
export const ICON_MIC =
    `${strokePath('M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z')}` +
    `${strokePath('M19 10v2a7 7 0 0 1-14 0v-2')}` +
    `${strokePath('M12 19v3')}`;
// ⇅ switch — two opposing arrows (top row right→left, bottom row left→right)
export const ICON_SWITCH =
    `${strokePath('M4 7h16l-3-3')}` +
    `${strokePath('M20 17H4l3 3')}`;
// ⑂ fork — git branch: two head circles + one base circle with bond curves
export const ICON_FORK =
    `${strokeCircle(6, 5, 3)}` +
    `${strokeCircle(18, 5, 3)}` +
    `${strokeCircle(18, 19, 3)}` +
    `${strokePath('M6 8v3a5 5 0 0 0 5 5h4')}` +
    `${strokePath('M18 8v8')}`;
// ⑂ fork-left — road splits; the LEFT branch carries the arrowhead
export const ICON_FORK_LEFT =
    `${strokePath('M12 21v-10')}` +
    `${strokePath('M12 11 7 6')}` +
    `${strokePath('M11 6L7 6L7 10')}`;
// ⑂ fork-right — mirror of fork-left; the RIGHT branch carries the arrowhead
export const ICON_FORK_RIGHT =
    `${strokePath('M12 21v-10')}` +
    `${strokePath('M12 11l5-5')}` +
    `${strokePath('M13 6h4v4')}`;

// ── playback / action family ────────────────────────────────────────────────

// ⟳ refresh — clockwise circular arrow with re-entry hook
export const ICON_REFRESH =
    `${strokePath('M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8')}` +
    `${strokePath('M21 3v5h-5')}`;
// ▶ play — outlined triangle
export const ICON_PLAY = strokePath('M5 3l14 9-14 9z');
// ■ stop — outlined square
export const ICON_STOP = strokeRect(6, 6, 12, 12, 1);
// 🗑 trash — lid, can body, two inner ribs (Lucide "trash-2")
export const ICON_TRASH =
    `${strokePath('M3 6h18')}` +
    `${strokePath('M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6')}` +
    `${strokePath('M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2')}` +
    `${strokePath('M10 11v6')}` +
    `${strokePath('M14 11v6')}`;
// ⭳ download — arrow down into a tray (Feather "download")
export const ICON_DOWNLOAD =
    `${strokePath('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4')}` +
    `${strokePath('M7 10l5 5 5-5')}` +
    `${strokePath('M12 15V3')}`;

// ── cloud / sync status family ──────────────────────────────────────────────

// ☁↑ cloud-upload — cloud outline + arrow up through its base (Lucide)
export const ICON_CLOUD_UPLOAD =
    `${strokePath('M12 13v8')}` +
    `${strokePath('M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242')}` +
    `${strokePath('m8 17 4-4 4 4')}`;
// ☁︎̸ cloud-off — cloud outline struck through by a diagonal
export const ICON_CLOUD_OFF =
    `${strokePath('M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z')}` +
    `${strokePath('m3 3 18 18')}`;
// ⟲̸ sync-off — two circular refresh arrows struck through by a diagonal
export const ICON_SYNC_OFF =
    `${strokePath('M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8')}` +
    `${strokePath('M21 3v5h-5')}` +
    `${strokePath('M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16')}` +
    `${strokePath('M8 16H3v5')}` +
    `${strokePath('m3 3 18 18')}`;

// ── contact / identity family ───────────────────────────────────────────────

// ☎ phone — handset curve (Feather "phone")
export const ICON_PHONE = strokePath(
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'
);
// ✉ mail — envelope body + flap fold
export const ICON_MAIL =
    `${strokePath('M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z')}` +
    `${strokePath('M22 6l-10 7L2 6')}`;
// 🌐 globe — meridian circle, equator, lens curves (Feather "globe")
export const ICON_GLOBE =
    `${strokeCircle(12, 12, 10)}` +
    `${strokePath('M2 12h20')}` +
    `${strokePath('M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z')}`;
// 📍 map-pin — teardrop boundary + center dot (Feather "map-pin")
export const ICON_MAP_PIN =
    `${strokePath('M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z')}` +
    `${strokeCircle(12, 10, 3)}`;

// ── theme family ────────────────────────────────────────────────────────────

// ☀ sun — core circle + eight rays (Lucide "sun")
export const ICON_SUN =
    `${strokeCircle(12, 12, 4)}` +
    `${strokePath('M12 2v2')}` +
    `${strokePath('M12 20v2')}` +
    `${strokePath('m4.93 4.93 1.41 1.41')}` +
    `${strokePath('m17.66 17.66 1.41 1.41')}` +
    `${strokePath('M2 12h2')}` +
    `${strokePath('M20 12h2')}` +
    `${strokePath('m6.34 17.66-1.41 1.41')}` +
    `${strokePath('m19.07 4.93-1.41 1.41')}`;
// ☾ moon — crescent (Lucide "moon")
export const ICON_MOON = strokePath('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z');
// ◐ contrast — circle with the right half filled (system/auto theme glyph)
export const ICON_CONTRAST =
    `${strokeCircle(12, 12, 10)}` +
    `<path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor" stroke="none"/>`;

// ── content family ──────────────────────────────────────────────────────────

// 📖 book — open book, two facing pages (Feather "book-open")
export const ICON_BOOK =
    `${strokePath('M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z')}` +
    `${strokePath('M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z')}`;
// ♪ music — beamed double note (Feather "music")
export const ICON_MUSIC =
    `${strokePath('M9 18V5l12-2v13')}` +
    `${strokeCircle(6, 18, 3)}` +
    `${strokeCircle(18, 16, 3)}`;
// 🎮 gamepad — controller body + d-pad + two buttons (Lucide "gamepad-2")
export const ICON_GAMEPAD =
    `${strokePath('M6 12h4')}` +
    `${strokePath('M8 10v4')}` +
    `${strokePath('M15 13h.01')}` +
    `${strokePath('M18 11h.01')}` +
    `${strokePath(
        'M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z'
    )}`;

// ── brands (solid fill marks) ───────────────────────────────────────────────

// Facebook circle-f mark (simple-icons, 24 grid)
export const ICON_FACEBOOK = fillPath(
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
);
// Twitter bird mark (simple-icons, 24 grid)
export const ICON_TWITTER = fillPath(
    'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z'
);
// Github octocat mark (simple-icons, 24 grid)
export const ICON_GITHUB = fillPath(
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
);
// Instagram — rounded square frame + lens circle + flash dot (Feather stroke style)
export const ICON_INSTAGRAM =
    `${strokeRect(2, 2, 20, 20, 5)}` +
    `${strokePath('M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z')}` +
    `${strokePath('M17.5 6.5h.01')}`;

// ── status family ───────────────────────────────────────────────────────────

// ⚠ warning — rounded triangle + exclamation (Lucide "triangle-alert")
export const ICON_WARNING =
    `${strokePath('m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z')}` +
    `${strokePath('M12 9v4')}` +
    `${strokePath('M12 17h.01')}`;
// ⓘ info — circle + stem and dot (Lucide "info")
export const ICON_INFO =
    `${strokeCircle(12, 12, 10)}` +
    `${strokePath('M12 16v-4')}` +
    `${strokePath('M12 8h.01')}`;
// ● dot — solid filled circle (active-state mark)
export const ICON_DOT = `<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>`;
// ⊘ ban — circle struck through by a diagonal (bypassed / no-entry mark)
export const ICON_BAN =
    `${strokeCircle(12, 12, 10)}` +
    `${strokePath('m4.9 4.9 14.2 14.2')}`;

// ── people / places family ──────────────────────────────────────────────────

// 👤 user — head circle + shoulders arc (Lucide "user")
export const ICON_USER =
    `${strokePath('M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2')}` +
    `${strokeCircle(12, 7, 4)}`;
// 📁 folder — tabbed folder outline (Lucide "folder")
export const ICON_FOLDER = strokePath(
    'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'
);
// 🔍 search — lens circle + handle (Lucide "search")
export const ICON_SEARCH =
    `${strokeCircle(11, 11, 8)}` +
    `${strokePath('m21 21-4.3-4.3')}`;

// ── tooling family (IDE chrome) ─────────────────────────────────────────────

// ⌨ terminal — prompt chevron + input line (Lucide "terminal")
export const ICON_TERMINAL =
    `${strokePath('m4 17 6-6-6-6')}` +
    `${strokePath('M12 19h8')}`;
// 🐞 bug — beetle body, antennae, legs (Lucide "bug")
export const ICON_BUG =
    `${strokePath('m8 2 1.88 1.88')}` +
    `${strokePath('M14.12 3.88 16 2')}` +
    `${strokePath('M9 7.13v-1a3.003 3.003 0 1 1 6 0v1')}` +
    `${strokePath('M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6z')}` +
    `${strokePath('M12 20v-9')}` +
    `${strokePath('M6.53 9C4.6 8.8 3 7.1 3 5')}` +
    `${strokePath('M6 13.12H3')}` +
    `${strokePath('M21 5c0 2.1-1.6 3.8-3.53 4')}` +
    `${strokePath('M21 13.12h-3')}`;
// ⚙ settings — gear ring + center hub (Lucide "settings")
export const ICON_SETTINGS =
    `${strokePath(
        'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'
    )}` +
    `${strokeCircle(12, 12, 3)}`;
// ⑄ network — top node fanning out to two base nodes (Lucide "network")
export const ICON_NETWORK =
    `${strokeRect(16, 16, 6, 6, 1)}` +
    `${strokeRect(2, 16, 6, 6, 1)}` +
    `${strokeRect(9, 2, 6, 6, 1)}` +
    `${strokePath('M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3')}` +
    `${strokePath('M12 12V8')}`;
// 💬 chat — square speech bubble with tail (Feather "message-square")
export const ICON_CHAT = strokePath('M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z');
// 🔔 bell — bell body + clapper (Lucide "bell")
export const ICON_BELL =
    `${strokePath('M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9')}` +
    `${strokePath('M10.3 21a1.94 1.94 0 0 0 3.4 0')}`;
// ⊙ commit — git commit node between two line segments (Lucide "git-commit-horizontal")
export const ICON_COMMIT =
    `${strokeCircle(12, 12, 3)}` +
    `${strokePath('M3 12h6')}` +
    `${strokePath('M15 12h6')}`;

// ── expansion batch (repo icon-consolidation sweep) ─────────────────────────
// Appended LAST so the pre-existing registry key order stays stable (the
// family table in icons.test.ts pins Object.keys(svgIcons) order exactly).

// ❚❚ pause — two bars (visual package's solid pause restyled to the stroke
// family; Lucide "pause" bar geometry)
export const ICON_PAUSE = `${strokeRect(6, 4, 4, 16, 1)}` + `${strokeRect(14, 4, 4, 16, 1)}`;
// ♥ heart — classic heart outline (Material favorite geometry from the visual
// package restyled to stroke; Lucide "heart")
export const ICON_HEART = strokePath(
    'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.51 4.04 3 5.5l7 7Z'
);
// ★ star — five-point star outline (Material star from the visual package
// restyled to stroke; Lucide "star")
export const ICON_STAR = strokePath(
    'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
);
// 🔖 bookmark — notched ribbon (Material bookmark from the visual package,
// stroked)
export const ICON_BOOKMARK = strokePath('M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z');
// ⌂ home — roof/wall shell + door notch (visual package's solid house restyled
// to stroke; Lucide "home")
export const ICON_HOME =
    `${strokePath('M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z')}` +
    `${strokePath('M9 22V12h6v10')}`;
// 📍 pin — teardrop boundary + center dot (visual package's solid pin restyled
// to stroke; hole center (12,9) carried over from the source geometry)
export const ICON_PIN =
    `${strokePath('M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z')}` +
    `${strokeCircle(12, 9, 2.5)}`;
// 🖼 image — picture frame + sun dot + mountain slash (Feather "image"; the
// comfy-dashboard GalleryNavGlyph/DataUriPreview ImageGlyph geometry)
export const ICON_IMAGE =
    `${strokeRect(3, 3, 18, 18, 2)}` +
    `${strokeCircle(8.5, 8.5, 1.5)}` +
    `${strokePath('m21 15-5-5L5 21')}`;
// ☰ workflows — three stacked rows (comfy-dashboard WorkflowsNavGlyph geometry)
export const ICON_WORKFLOWS =
    `${strokeRect(3, 4, 18, 4, 1)}` +
    `${strokeRect(3, 10, 18, 4, 1)}` +
    `${strokeRect(3, 16, 18, 4, 1)}`;
// ⧉ paste — clipboard body + top clip (Lucide "clipboard"; comfy-dashboard
// PasteGlyph geometry)
export const ICON_PASTE =
    `${strokePath('M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2')}` +
    `${strokeRect(8, 2, 8, 4, 1)}`;
// 🪄 wand — rounded shaft + shine slashes and sparkles (Lucide "wand-sparkles";
// comfy-dashboard WandGlyph geometry, both paths merged per source)
export const ICON_WAND =
    `${strokePath(
        'm21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z'
    )}` +
    `${strokePath('m14 7 3 3M5 6v4M7 8H3M19 14v4M21 16h-4M10 2v2M11 3H9')}`;
// ○ circle — centered ring (ScriptingSpaceDraw CIRCLE_ICON path data
// normalized to the family strokeCircle helper: r=9 at 12,12)
export const ICON_CIRCLE = strokeCircle(12, 12, 9);
// ▭ rectangle — crisp 16×14 box (ScriptingSpaceDraw RECT_ICON 'M4 5h16v14H4z'
// normalized to strokeRect; rx=0 keeps the source's sharp corners)
export const ICON_RECTANGLE = strokeRect(4, 5, 16, 14, 0);
// ╱ line — diagonal stroke (ScriptingSpaceDraw LINE_ICON 'M4 20L20 4')
export const ICON_LINE = strokePath('M4 20L20 4');
// 🔒 lock — shackle arc over the body block (Lucide "lock")
export const ICON_LOCK = `${strokeRect(3, 11, 18, 11, 2)}` + `${strokePath('M7 11V7a5 5 0 0 1 10 0v4')}`;
// ⧗ hourglass — top/bottom caps + mirrored funnel halves (Lucide "hourglass")
export const ICON_HOURGLASS =
    `${strokePath('M5 22h14')}` +
    `${strokePath('M5 2h14')}` +
    `${strokePath('M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22')}` +
    `${strokePath('M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2')}`;
// 👁 eye — almond outline + pupil (Feather "eye")
export const ICON_EYE =
    `${strokePath('M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z')}` +
    `${strokeCircle(12, 12, 3)}`;
// ⚡ bolt — lightning polygon (Feather "zap" points as a closed path)
export const ICON_BOLT = strokePath('M13 2 3 14h9l-1 8 10-12h-9l1-8z');
// 🔨 hammer — mallet head bar over a vertical shaft (clean 24-grid geometry: rounded
// head rect + handle path; the figure a tools catalogue toggle carries)
export const ICON_HAMMER = `${strokeRect(4, 4, 16, 6, 2)}` + `${strokePath('M12 10v10')}`;
// {} braces — the curly-brace pair that fences a code block (Lucide "braces")
export const ICON_BRACES =
    `${strokePath('M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1')}` +
    `${strokePath('M16 3h1a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1')}`;

// ── fallback glyph (appended LAST — keeps the pre-existing registry key
// order stable; the family table in icons.test.ts pins key order exactly) ────

// ? question — the UNKNOWN-NAME fallback glyph: the help-curve + dot of
// Lucide "circle-help" with the enclosing circle removed, so it reads as a
// bare 24-grid question mark in the stroke family. Consumed DIRECTLY (as a
// module-level constant, never via the registry — registry membership is
// tree-shake-dependent, see icons.ts TREE-SHAKING contract) by svg-string.ts
// (FALLBACK_ENTRY), svg-icon.tsx (SvgIcon miss branch) and getIcon.
export const ICON_QUESTION =
    `${strokePath('M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3')}` +
    `${strokePath('M12 17h.01')}`;
