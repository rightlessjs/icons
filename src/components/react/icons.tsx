/**
 * icons — one NAMED React component per built-in icon.
 *
 * TREE-SHAKING: each component closes over exactly ONE definition constant
 * (../svg/definitions.ts) — importing `CloseIcon` from the barrel pulls the
 * close geometry and this component, nothing else. No registry access at
 * render time, so a single imported icon never drags in the other built-ins
 * (package.json "sideEffects": false completes the contract).
 *
 * NAMING: components are PascalCase + "Icon" suffix (CloseIcon) and keyed in
 * svgIconComponents by the shared REGISTRY name ('close') — the same key
 * svgString/svgExport/svgIcons use, so one name resolves in both layers.
 *
 * COMPONENT SHAPE: plain function components (no hooks, no state) around
 * IconBase — see ../react/svg-icon.tsx for the shell contract (24×24 stroke
 * system, currentColor, decorative a11y defaults, data-icon hook, spread
 * props override last).
 */
import React from 'react';
import { IconBase } from './svg-icon';
import type { IconProps } from './svg-icon';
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
} from '../svg/definitions';

export const CheckIcon = (props: IconProps) => (
    <IconBase name="check" content={ICON_CHECK} {...props} />
);
export const CloseIcon = (props: IconProps) => (
    <IconBase name="close" content={ICON_CLOSE} {...props} />
);
export const PlusIcon = (props: IconProps) => (
    <IconBase name="plus" content={ICON_PLUS} {...props} />
);
export const MinusIcon = (props: IconProps) => (
    <IconBase name="minus" content={ICON_MINUS} {...props} />
);
export const MenuIcon = (props: IconProps) => (
    <IconBase name="menu" content={ICON_MENU} {...props} />
);
export const ChevronDownIcon = (props: IconProps) => (
    <IconBase name="chevronDown" content={ICON_CHEVRON_DOWN} {...props} />
);
export const ChevronUpIcon = (props: IconProps) => (
    <IconBase name="chevronUp" content={ICON_CHEVRON_UP} {...props} />
);
export const ChevronLeftIcon = (props: IconProps) => (
    <IconBase name="chevronLeft" content={ICON_CHEVRON_LEFT} {...props} />
);
export const ChevronRightIcon = (props: IconProps) => (
    <IconBase name="chevronRight" content={ICON_CHEVRON_RIGHT} {...props} />
);
export const UnfoldLessIcon = (props: IconProps) => (
    <IconBase name="unfoldLess" content={ICON_UNFOLD_LESS} {...props} />
);
export const ArrowRightIcon = (props: IconProps) => (
    <IconBase name="arrowRight" content={ICON_ARROW_RIGHT} {...props} />
);
export const ArrowBackIcon = (props: IconProps) => (
    <IconBase name="arrowBack" content={ICON_ARROW_BACK} {...props} />
);
export const CopyIcon = (props: IconProps) => (
    <IconBase name="copy" content={ICON_COPY} {...props} />
);
export const EditIcon = (props: IconProps) => (
    <IconBase name="edit" content={ICON_EDIT} {...props} />
);
export const MicIcon = (props: IconProps) => (
    <IconBase name="mic" content={ICON_MIC} {...props} />
);
export const SwitchIcon = (props: IconProps) => (
    <IconBase name="switch" content={ICON_SWITCH} {...props} />
);
export const ForkIcon = (props: IconProps) => (
    <IconBase name="fork" content={ICON_FORK} {...props} />
);
export const ForkLeftIcon = (props: IconProps) => (
    <IconBase name="forkLeft" content={ICON_FORK_LEFT} {...props} />
);
export const ForkRightIcon = (props: IconProps) => (
    <IconBase name="forkRight" content={ICON_FORK_RIGHT} {...props} />
);
export const RefreshIcon = (props: IconProps) => (
    <IconBase name="refresh" content={ICON_REFRESH} {...props} />
);
export const PlayIcon = (props: IconProps) => (
    <IconBase name="play" content={ICON_PLAY} {...props} />
);
export const StopIcon = (props: IconProps) => (
    <IconBase name="stop" content={ICON_STOP} {...props} />
);
export const TrashIcon = (props: IconProps) => (
    <IconBase name="trash" content={ICON_TRASH} {...props} />
);
export const DownloadIcon = (props: IconProps) => (
    <IconBase name="download" content={ICON_DOWNLOAD} {...props} />
);
export const CloudUploadIcon = (props: IconProps) => (
    <IconBase name="cloudUpload" content={ICON_CLOUD_UPLOAD} {...props} />
);
export const CloudOffIcon = (props: IconProps) => (
    <IconBase name="cloudOff" content={ICON_CLOUD_OFF} {...props} />
);
export const SyncOffIcon = (props: IconProps) => (
    <IconBase name="syncOff" content={ICON_SYNC_OFF} {...props} />
);
export const PhoneIcon = (props: IconProps) => (
    <IconBase name="phone" content={ICON_PHONE} {...props} />
);
export const MailIcon = (props: IconProps) => (
    <IconBase name="mail" content={ICON_MAIL} {...props} />
);
export const GlobeIcon = (props: IconProps) => (
    <IconBase name="globe" content={ICON_GLOBE} {...props} />
);
export const MapPinIcon = (props: IconProps) => (
    <IconBase name="mapPin" content={ICON_MAP_PIN} {...props} />
);
export const SunIcon = (props: IconProps) => (
    <IconBase name="sun" content={ICON_SUN} {...props} />
);
export const MoonIcon = (props: IconProps) => (
    <IconBase name="moon" content={ICON_MOON} {...props} />
);
export const ContrastIcon = (props: IconProps) => (
    <IconBase name="contrast" content={ICON_CONTRAST} {...props} />
);
export const BookIcon = (props: IconProps) => (
    <IconBase name="book" content={ICON_BOOK} {...props} />
);
export const MusicIcon = (props: IconProps) => (
    <IconBase name="music" content={ICON_MUSIC} {...props} />
);
export const GamepadIcon = (props: IconProps) => (
    <IconBase name="gamepad" content={ICON_GAMEPAD} {...props} />
);
export const FacebookIcon = (props: IconProps) => (
    <IconBase name="facebook" content={ICON_FACEBOOK} {...props} />
);
export const TwitterIcon = (props: IconProps) => (
    <IconBase name="twitter" content={ICON_TWITTER} {...props} />
);
export const GithubIcon = (props: IconProps) => (
    <IconBase name="github" content={ICON_GITHUB} {...props} />
);
export const InstagramIcon = (props: IconProps) => (
    <IconBase name="instagram" content={ICON_INSTAGRAM} {...props} />
);
export const WarningIcon = (props: IconProps) => (
    <IconBase name="warning" content={ICON_WARNING} {...props} />
);
export const InfoIcon = (props: IconProps) => (
    <IconBase name="info" content={ICON_INFO} {...props} />
);
export const DotIcon = (props: IconProps) => (
    <IconBase name="dot" content={ICON_DOT} {...props} />
);
export const BanIcon = (props: IconProps) => (
    <IconBase name="ban" content={ICON_BAN} {...props} />
);
export const UserIcon = (props: IconProps) => (
    <IconBase name="user" content={ICON_USER} {...props} />
);
export const FolderIcon = (props: IconProps) => (
    <IconBase name="folder" content={ICON_FOLDER} {...props} />
);
export const SearchIcon = (props: IconProps) => (
    <IconBase name="search" content={ICON_SEARCH} {...props} />
);
export const TerminalIcon = (props: IconProps) => (
    <IconBase name="terminal" content={ICON_TERMINAL} {...props} />
);
export const BugIcon = (props: IconProps) => (
    <IconBase name="bug" content={ICON_BUG} {...props} />
);
export const SettingsIcon = (props: IconProps) => (
    <IconBase name="settings" content={ICON_SETTINGS} {...props} />
);
export const NetworkIcon = (props: IconProps) => (
    <IconBase name="network" content={ICON_NETWORK} {...props} />
);
export const ChatIcon = (props: IconProps) => (
    <IconBase name="chat" content={ICON_CHAT} {...props} />
);
export const BellIcon = (props: IconProps) => (
    <IconBase name="bell" content={ICON_BELL} {...props} />
);
export const CommitIcon = (props: IconProps) => (
    <IconBase name="commit" content={ICON_COMMIT} {...props} />
);

/**
 * Every built-in React component keyed by its shared registry name — the
 * dynamic-discovery counterpart of svgIcons (string factories). Importing
 * the map keeps ALL icon components in the bundle (same trade as svgIcons);
 * per-icon named imports above are the tree-shakable path.
 */
export const svgIconComponents: { [name: string]: React.FC<IconProps> } = {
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
};
