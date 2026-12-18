/**
 * icons — built-in icon factories, ONE NAMED EXPORT PER ICON.
 *
 * TREE-SHAKING: every factory is created by a pure-annotated (rollup magic
 * comment) createSvg call. The annotation tells bundlers the call (including
 * the registry registration side effect inside svg-create.ts) may be dropped
 * when the export is unused — combined with "sideEffects": false in
 * package.json, importing `svgClose` from the barrel keeps ONLY the close
 * icon in the bundle; every other built-in is eliminated.
 *
 * REGISTRY COUPLING (the flip side): each factory REGISTERS its definition
 * (createSvg → svgRegistry) as a side effect, so string-level APIs
 * (svgString('close'), svgExport()) resolve built-ins only when the
 * corresponding factory module bindings survive tree-shaking. Importing the
 * `svgIcons` bulk map below (or several factories) guarantees the whole
 * built-in set is registered; importing ONLY svgString and calling it with
 * a built-in name that nothing else referenced falls back to the question
 * mark (svg-string.ts FALLBACK_ENTRY) instead of yielding ''. That is the
 * deliberate trade for per-icon tree-shaking — cross-reference:
 * definitions.ts (geometry source), svg-create.ts (factory + registration).
 *
 * GEOMETRY lives in ./definitions.ts (ICON_* constants) — this module adds
 * ONLY the factory + registration layer over it.
 */
import { createSvg } from './svg-create';
import type { SvgFactory } from './svg-create';
import {
    ICON_CHECK,
    ICON_CLOSE,
    ICON_PLUS,
    ICON_MINUS,
    ICON_MENU,
    ICON_CHEVRON_DOWN,
    ICON_CHEVRON_UP,
    ICON_CHEVRON_LEFT,
    ICON_CHEVRON_RIGHT,
    ICON_UNFOLD_LESS,
    ICON_ARROW_RIGHT,
    ICON_ARROW_BACK,
    ICON_COPY,
    ICON_EDIT,
    ICON_MIC,
    ICON_SWITCH,
    ICON_FORK,
    ICON_FORK_LEFT,
    ICON_FORK_RIGHT,
    ICON_REFRESH,
    ICON_PLAY,
    ICON_STOP,
    ICON_TRASH,
    ICON_DOWNLOAD,
    ICON_CLOUD_UPLOAD,
    ICON_CLOUD_OFF,
    ICON_SYNC_OFF,
    ICON_PHONE,
    ICON_MAIL,
    ICON_GLOBE,
    ICON_MAP_PIN,
    ICON_SUN,
    ICON_MOON,
    ICON_CONTRAST,
    ICON_BOOK,
    ICON_MUSIC,
    ICON_GAMEPAD,
    ICON_FACEBOOK,
    ICON_TWITTER,
    ICON_GITHUB,
    ICON_INSTAGRAM,
    ICON_WARNING,
    ICON_INFO,
    ICON_DOT,
    ICON_BAN,
    ICON_USER,
    ICON_FOLDER,
    ICON_SEARCH,
    ICON_TERMINAL,
    ICON_BUG,
    ICON_SETTINGS,
    ICON_NETWORK,
    ICON_CHAT,
    ICON_BELL,
    ICON_COMMIT,
    ICON_PAUSE,
    ICON_HEART,
    ICON_STAR,
    ICON_BOOKMARK,
    ICON_HOME,
    ICON_PIN,
    ICON_IMAGE,
    ICON_WORKFLOWS,
    ICON_PASTE,
    ICON_WAND,
    ICON_CIRCLE,
    ICON_RECTANGLE,
    ICON_LINE,
    ICON_LOCK,
    ICON_HOURGLASS,
    ICON_EYE,
    ICON_BOLT,
    ICON_HAMMER,
    ICON_BRACES,
    ICON_QUESTION,
} from './definitions';

// ── per-icon factories (the tree-shakable surface) ──────────────────────────

export const svgCheck = /*#__PURE__*/ createSvg('check', ICON_CHECK);
export const svgClose = /*#__PURE__*/ createSvg('close', ICON_CLOSE);
export const svgPlus = /*#__PURE__*/ createSvg('plus', ICON_PLUS);
export const svgMinus = /*#__PURE__*/ createSvg('minus', ICON_MINUS);
export const svgMenu = /*#__PURE__*/ createSvg('menu', ICON_MENU);
export const svgChevronDown = /*#__PURE__*/ createSvg('chevronDown', ICON_CHEVRON_DOWN);
export const svgChevronUp = /*#__PURE__*/ createSvg('chevronUp', ICON_CHEVRON_UP);
export const svgChevronLeft = /*#__PURE__*/ createSvg('chevronLeft', ICON_CHEVRON_LEFT);
export const svgChevronRight = /*#__PURE__*/ createSvg('chevronRight', ICON_CHEVRON_RIGHT);
export const svgUnfoldLess = /*#__PURE__*/ createSvg('unfoldLess', ICON_UNFOLD_LESS);
export const svgArrowRight = /*#__PURE__*/ createSvg('arrowRight', ICON_ARROW_RIGHT);
export const svgArrowBack = /*#__PURE__*/ createSvg('arrowBack', ICON_ARROW_BACK);
export const svgCopy = /*#__PURE__*/ createSvg('copy', ICON_COPY);
export const svgEdit = /*#__PURE__*/ createSvg('edit', ICON_EDIT);
export const svgMic = /*#__PURE__*/ createSvg('mic', ICON_MIC);
export const svgSwitch = /*#__PURE__*/ createSvg('switch', ICON_SWITCH);
export const svgFork = /*#__PURE__*/ createSvg('fork', ICON_FORK);
export const svgForkLeft = /*#__PURE__*/ createSvg('forkLeft', ICON_FORK_LEFT);
export const svgForkRight = /*#__PURE__*/ createSvg('forkRight', ICON_FORK_RIGHT);
export const svgRefresh = /*#__PURE__*/ createSvg('refresh', ICON_REFRESH);
export const svgPlay = /*#__PURE__*/ createSvg('play', ICON_PLAY);
export const svgStop = /*#__PURE__*/ createSvg('stop', ICON_STOP);
export const svgTrash = /*#__PURE__*/ createSvg('trash', ICON_TRASH);
export const svgDownload = /*#__PURE__*/ createSvg('download', ICON_DOWNLOAD);
export const svgCloudUpload = /*#__PURE__*/ createSvg('cloudUpload', ICON_CLOUD_UPLOAD);
export const svgCloudOff = /*#__PURE__*/ createSvg('cloudOff', ICON_CLOUD_OFF);
export const svgSyncOff = /*#__PURE__*/ createSvg('syncOff', ICON_SYNC_OFF);
export const svgPhone = /*#__PURE__*/ createSvg('phone', ICON_PHONE);
export const svgMail = /*#__PURE__*/ createSvg('mail', ICON_MAIL);
export const svgGlobe = /*#__PURE__*/ createSvg('globe', ICON_GLOBE);
export const svgMapPin = /*#__PURE__*/ createSvg('mapPin', ICON_MAP_PIN);
export const svgSun = /*#__PURE__*/ createSvg('sun', ICON_SUN);
export const svgMoon = /*#__PURE__*/ createSvg('moon', ICON_MOON);
export const svgContrast = /*#__PURE__*/ createSvg('contrast', ICON_CONTRAST);
export const svgBook = /*#__PURE__*/ createSvg('book', ICON_BOOK);
export const svgMusic = /*#__PURE__*/ createSvg('music', ICON_MUSIC);
export const svgGamepad = /*#__PURE__*/ createSvg('gamepad', ICON_GAMEPAD);
export const svgFacebook = /*#__PURE__*/ createSvg('facebook', ICON_FACEBOOK);
export const svgTwitter = /*#__PURE__*/ createSvg('twitter', ICON_TWITTER);
export const svgGithub = /*#__PURE__*/ createSvg('github', ICON_GITHUB);
export const svgInstagram = /*#__PURE__*/ createSvg('instagram', ICON_INSTAGRAM);
export const svgWarning = /*#__PURE__*/ createSvg('warning', ICON_WARNING);
export const svgInfo = /*#__PURE__*/ createSvg('info', ICON_INFO);
export const svgDot = /*#__PURE__*/ createSvg('dot', ICON_DOT);
export const svgBan = /*#__PURE__*/ createSvg('ban', ICON_BAN);
export const svgUser = /*#__PURE__*/ createSvg('user', ICON_USER);
export const svgFolder = /*#__PURE__*/ createSvg('folder', ICON_FOLDER);
export const svgSearch = /*#__PURE__*/ createSvg('search', ICON_SEARCH);
export const svgTerminal = /*#__PURE__*/ createSvg('terminal', ICON_TERMINAL);
export const svgBug = /*#__PURE__*/ createSvg('bug', ICON_BUG);
export const svgSettings = /*#__PURE__*/ createSvg('settings', ICON_SETTINGS);
export const svgNetwork = /*#__PURE__*/ createSvg('network', ICON_NETWORK);
export const svgChat = /*#__PURE__*/ createSvg('chat', ICON_CHAT);
export const svgBell = /*#__PURE__*/ createSvg('bell', ICON_BELL);
export const svgCommit = /*#__PURE__*/ createSvg('commit', ICON_COMMIT);
// Expansion batch — appended last to keep pre-existing registry order stable
export const svgPause = /*#__PURE__*/ createSvg('pause', ICON_PAUSE);
export const svgHeart = /*#__PURE__*/ createSvg('heart', ICON_HEART);
export const svgStar = /*#__PURE__*/ createSvg('star', ICON_STAR);
export const svgBookmark = /*#__PURE__*/ createSvg('bookmark', ICON_BOOKMARK);
export const svgHome = /*#__PURE__*/ createSvg('home', ICON_HOME);
export const svgPin = /*#__PURE__*/ createSvg('pin', ICON_PIN);
export const svgImage = /*#__PURE__*/ createSvg('image', ICON_IMAGE);
export const svgWorkflows = /*#__PURE__*/ createSvg('workflows', ICON_WORKFLOWS);
export const svgPaste = /*#__PURE__*/ createSvg('paste', ICON_PASTE);
export const svgWand = /*#__PURE__*/ createSvg('wand', ICON_WAND);
export const svgCircle = /*#__PURE__*/ createSvg('circle', ICON_CIRCLE);
export const svgRectangle = /*#__PURE__*/ createSvg('rectangle', ICON_RECTANGLE);
export const svgLine = /*#__PURE__*/ createSvg('line', ICON_LINE);
export const svgLock = /*#__PURE__*/ createSvg('lock', ICON_LOCK);
export const svgHourglass = /*#__PURE__*/ createSvg('hourglass', ICON_HOURGLASS);
export const svgEye = /*#__PURE__*/ createSvg('eye', ICON_EYE);
export const svgBolt = /*#__PURE__*/ createSvg('bolt', ICON_BOLT);
export const svgHammer = /*#__PURE__*/ createSvg('hammer', ICON_HAMMER);
export const svgBraces = /*#__PURE__*/ createSvg('braces', ICON_BRACES);
// Question fallback — LAST in evaluation order so the pre-existing registry
// key order (pinned by icons.test.ts) stays stable
export const svgQuestion = /*#__PURE__*/ createSvg('question', ICON_QUESTION);

// ── bulk map (opt-in whole-set access + registration guarantee) ─────────────

/**
 * Every built-in factory keyed by registry name. Importing this map keeps
 * ALL built-ins in the bundle (each key references its factory binding) and
 * guarantees every registry entry is populated — the escape hatch for
 * string-level bulk consumers (svgString/svgExport on arbitrary names).
 */
export const svgIcons: { [name: string]: SvgFactory } = {
    check: svgCheck,
    close: svgClose,
    plus: svgPlus,
    minus: svgMinus,
    menu: svgMenu,
    chevronDown: svgChevronDown,
    chevronUp: svgChevronUp,
    chevronLeft: svgChevronLeft,
    chevronRight: svgChevronRight,
    unfoldLess: svgUnfoldLess,
    arrowRight: svgArrowRight,
    arrowBack: svgArrowBack,
    copy: svgCopy,
    edit: svgEdit,
    mic: svgMic,
    switch: svgSwitch,
    fork: svgFork,
    forkLeft: svgForkLeft,
    forkRight: svgForkRight,
    refresh: svgRefresh,
    play: svgPlay,
    stop: svgStop,
    trash: svgTrash,
    download: svgDownload,
    cloudUpload: svgCloudUpload,
    cloudOff: svgCloudOff,
    syncOff: svgSyncOff,
    phone: svgPhone,
    mail: svgMail,
    globe: svgGlobe,
    mapPin: svgMapPin,
    sun: svgSun,
    moon: svgMoon,
    contrast: svgContrast,
    book: svgBook,
    music: svgMusic,
    gamepad: svgGamepad,
    facebook: svgFacebook,
    twitter: svgTwitter,
    github: svgGithub,
    instagram: svgInstagram,
    warning: svgWarning,
    info: svgInfo,
    dot: svgDot,
    ban: svgBan,
    user: svgUser,
    folder: svgFolder,
    search: svgSearch,
    terminal: svgTerminal,
    bug: svgBug,
    settings: svgSettings,
    network: svgNetwork,
    chat: svgChat,
    bell: svgBell,
    commit: svgCommit,
    // Expansion batch — appended last to keep pre-existing key order stable
    pause: svgPause,
    heart: svgHeart,
    star: svgStar,
    bookmark: svgBookmark,
    home: svgHome,
    pin: svgPin,
    image: svgImage,
    workflows: svgWorkflows,
    paste: svgPaste,
    wand: svgWand,
    circle: svgCircle,
    rectangle: svgRectangle,
    line: svgLine,
    lock: svgLock,
    hourglass: svgHourglass,
    eye: svgEye,
    bolt: svgBolt,
    // T5e batch — the tools-catalogue hammer and the code-block braces (appended last,
    // same rule as the expansion batch above: key order stays stable for the pins)
    hammer: svgHammer,
    braces: svgBraces,
    // Question fallback — appended last, same key-order rule as above
    question: svgQuestion,
};
