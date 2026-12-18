/**
 * icons — one NAMED React component per built-in icon.
 *
 * TREE-SHAKING: every component is built by the side-effect-free icon()
 * factory (./svg-icon.tsx) with exactly ONE definition constant
 * (../svg/definitions.ts) passed at its call site — importing `CloseIcon`
 * from the barrel pulls the close geometry, the factory, and this component,
 * nothing else. No module-wide definitions import, no registry access at
 * render time, so a single imported icon never drags in the other built-ins
 * (package.json "sideEffects": false completes the contract).
 *
 * TAGGING: icon() attaches static tags to each component — iconName (the
 * registry name) + iconContent (its geometry constant) — pure data set once
 * at module load. Quadrant composition reads a child's geometry from these
 * tags, never from the registry (a tree-shaken app may never have registered
 * the name) — see the QUADRANT COMPOSITION note in ./svg-icon.tsx. SvgIcon
 * gets no tags; its name is a runtime prop.
 *
 * NAMING: components are PascalCase + "Icon" suffix (CloseIcon) and keyed in
 * svgIconComponents by the shared REGISTRY name ('close') — the same key
 * svgString/svgExport/svgIcons use, so one name resolves in both layers.
 *
 * COMPONENT SHAPE: plain function components (no hooks, no state) around
 * IconBase (via icon()) — see ../react/svg-icon.tsx for the shell contract
 * (24×24 stroke system, currentColor, decorative a11y defaults, data-icon
 * hook, spread props override last, quadrant composition).
 */
import { icon } from './svg-icon';
import type { TaggedIconComponent } from './svg-icon';
import { objectHasKey } from '@presource/core';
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
} from '../svg/definitions';

export const CheckIcon = icon('check', ICON_CHECK);

export const CloseIcon = icon('close', ICON_CLOSE);

export const PlusIcon = icon('plus', ICON_PLUS);

export const MinusIcon = icon('minus', ICON_MINUS);

export const MenuIcon = icon('menu', ICON_MENU);

export const ChevronDownIcon = icon('chevronDown', ICON_CHEVRON_DOWN);

export const ChevronUpIcon = icon('chevronUp', ICON_CHEVRON_UP);

export const ChevronLeftIcon = icon('chevronLeft', ICON_CHEVRON_LEFT);

export const ChevronRightIcon = icon('chevronRight', ICON_CHEVRON_RIGHT);

export const UnfoldLessIcon = icon('unfoldLess', ICON_UNFOLD_LESS);

export const ArrowRightIcon = icon('arrowRight', ICON_ARROW_RIGHT);

export const ArrowBackIcon = icon('arrowBack', ICON_ARROW_BACK);

export const CopyIcon = icon('copy', ICON_COPY);

export const EditIcon = icon('edit', ICON_EDIT);

export const MicIcon = icon('mic', ICON_MIC);

export const SwitchIcon = icon('switch', ICON_SWITCH);

export const ForkIcon = icon('fork', ICON_FORK);

export const ForkLeftIcon = icon('forkLeft', ICON_FORK_LEFT);

export const ForkRightIcon = icon('forkRight', ICON_FORK_RIGHT);

export const RefreshIcon = icon('refresh', ICON_REFRESH);

export const PlayIcon = icon('play', ICON_PLAY);

export const StopIcon = icon('stop', ICON_STOP);

export const TrashIcon = icon('trash', ICON_TRASH);

export const DownloadIcon = icon('download', ICON_DOWNLOAD);

export const CloudUploadIcon = icon('cloudUpload', ICON_CLOUD_UPLOAD);

export const CloudOffIcon = icon('cloudOff', ICON_CLOUD_OFF);

export const SyncOffIcon = icon('syncOff', ICON_SYNC_OFF);

export const PhoneIcon = icon('phone', ICON_PHONE);

export const MailIcon = icon('mail', ICON_MAIL);

export const GlobeIcon = icon('globe', ICON_GLOBE);

export const MapPinIcon = icon('mapPin', ICON_MAP_PIN);

export const SunIcon = icon('sun', ICON_SUN);

export const MoonIcon = icon('moon', ICON_MOON);

export const ContrastIcon = icon('contrast', ICON_CONTRAST);

export const BookIcon = icon('book', ICON_BOOK);

export const MusicIcon = icon('music', ICON_MUSIC);

export const GamepadIcon = icon('gamepad', ICON_GAMEPAD);

export const FacebookIcon = icon('facebook', ICON_FACEBOOK);

export const TwitterIcon = icon('twitter', ICON_TWITTER);

export const GithubIcon = icon('github', ICON_GITHUB);

export const InstagramIcon = icon('instagram', ICON_INSTAGRAM);

export const WarningIcon = icon('warning', ICON_WARNING);

export const InfoIcon = icon('info', ICON_INFO);

export const DotIcon = icon('dot', ICON_DOT);

export const BanIcon = icon('ban', ICON_BAN);

export const UserIcon = icon('user', ICON_USER);

export const FolderIcon = icon('folder', ICON_FOLDER);

export const SearchIcon = icon('search', ICON_SEARCH);

export const TerminalIcon = icon('terminal', ICON_TERMINAL);

export const BugIcon = icon('bug', ICON_BUG);

export const SettingsIcon = icon('settings', ICON_SETTINGS);

export const NetworkIcon = icon('network', ICON_NETWORK);

export const ChatIcon = icon('chat', ICON_CHAT);

export const BellIcon = icon('bell', ICON_BELL);

export const CommitIcon = icon('commit', ICON_COMMIT);

// Expansion batch — appended last to keep pre-existing map key order stable
export const PauseIcon = icon('pause', ICON_PAUSE);

export const HeartIcon = icon('heart', ICON_HEART);

export const StarIcon = icon('star', ICON_STAR);

export const BookmarkIcon = icon('bookmark', ICON_BOOKMARK);

export const HomeIcon = icon('home', ICON_HOME);

export const PinIcon = icon('pin', ICON_PIN);

export const ImageIcon = icon('image', ICON_IMAGE);

export const WorkflowsIcon = icon('workflows', ICON_WORKFLOWS);

export const PasteIcon = icon('paste', ICON_PASTE);

export const WandIcon = icon('wand', ICON_WAND);

export const CircleIcon = icon('circle', ICON_CIRCLE);

export const RectangleIcon = icon('rectangle', ICON_RECTANGLE);

export const LineIcon = icon('line', ICON_LINE);

export const LockIcon = icon('lock', ICON_LOCK);

export const HourglassIcon = icon('hourglass', ICON_HOURGLASS);

export const EyeIcon = icon('eye', ICON_EYE);

export const BoltIcon = icon('bolt', ICON_BOLT);

export const HammerIcon = icon('hammer', ICON_HAMMER);

export const BracesIcon = icon('braces', ICON_BRACES);

// Question fallback component — LAST so the pre-existing svgIconComponents
// key order (consistency pin vs svgIcons in icons.test.tsx) stays stable
export const QuestionIcon = icon('question', ICON_QUESTION);


/**
 * Every built-in React component keyed by its shared registry name — the
 * dynamic-discovery counterpart of svgIcons (string factories). Importing
 * the map keeps ALL icon components in the bundle (same trade as svgIcons);
 * per-icon named imports above are the tree-shakable path. Value type is
 * TaggedIconComponent: every entry carries its iconName/iconContent tags
 * (pinned against this map's keys and the definition constants by
 * quadrant.test.tsx).
 */
export const svgIconComponents: { [name: string]: TaggedIconComponent } = {
    check: CheckIcon,
    close: CloseIcon,
    plus: PlusIcon,
    minus: MinusIcon,
    menu: MenuIcon,
    chevronDown: ChevronDownIcon,
    chevronUp: ChevronUpIcon,
    chevronLeft: ChevronLeftIcon,
    chevronRight: ChevronRightIcon,
    unfoldLess: UnfoldLessIcon,
    arrowRight: ArrowRightIcon,
    arrowBack: ArrowBackIcon,
    copy: CopyIcon,
    edit: EditIcon,
    mic: MicIcon,
    switch: SwitchIcon,
    fork: ForkIcon,
    forkLeft: ForkLeftIcon,
    forkRight: ForkRightIcon,
    refresh: RefreshIcon,
    play: PlayIcon,
    stop: StopIcon,
    trash: TrashIcon,
    download: DownloadIcon,
    cloudUpload: CloudUploadIcon,
    cloudOff: CloudOffIcon,
    syncOff: SyncOffIcon,
    phone: PhoneIcon,
    mail: MailIcon,
    globe: GlobeIcon,
    mapPin: MapPinIcon,
    sun: SunIcon,
    moon: MoonIcon,
    contrast: ContrastIcon,
    book: BookIcon,
    music: MusicIcon,
    gamepad: GamepadIcon,
    facebook: FacebookIcon,
    twitter: TwitterIcon,
    github: GithubIcon,
    instagram: InstagramIcon,
    warning: WarningIcon,
    info: InfoIcon,
    dot: DotIcon,
    ban: BanIcon,
    user: UserIcon,
    folder: FolderIcon,
    search: SearchIcon,
    terminal: TerminalIcon,
    bug: BugIcon,
    settings: SettingsIcon,
    network: NetworkIcon,
    chat: ChatIcon,
    bell: BellIcon,
    commit: CommitIcon,
    // Expansion batch — appended last to keep pre-existing key order stable
    pause: PauseIcon,
    heart: HeartIcon,
    star: StarIcon,
    bookmark: BookmarkIcon,
    home: HomeIcon,
    pin: PinIcon,
    image: ImageIcon,
    workflows: WorkflowsIcon,
    paste: PasteIcon,
    wand: WandIcon,
    circle: CircleIcon,
    rectangle: RectangleIcon,
    line: LineIcon,
    lock: LockIcon,
    hourglass: HourglassIcon,
    eye: EyeIcon,
    bolt: BoltIcon,
    // T5e batch — appended last, same rule as the expansion batch above
    hammer: HammerIcon,
    braces: BracesIcon,
    // Question fallback — appended last, same key-order rule as above
    question: QuestionIcon,
};

/**
 * getIcon — NAME-BASED component lookup with the question-mark fallback:
 *   hit  → the EXACT component from svgIconComponents (reference-identical,
 *          e.g. getIcon('close') === CloseIcon)
 *   miss → QuestionIcon — unknown names AND prototype-chain names ('toString',
 *          'constructor'): objectHasKey is an OWN-property check, so inherited
 *          Object.prototype keys fall through to the fallback instead of
 *          resolving to non-component values.
 * The React counterpart of the svg-string.ts / svg-icon.tsx fallbacks.
 * Importing this helper drags in the whole component map (same trade as
 * importing svgIconComponents).
 */
export const getIcon = (name: string): TaggedIconComponent =>
    objectHasKey(svgIconComponents, name) ? svgIconComponents[name] : QuestionIcon;
