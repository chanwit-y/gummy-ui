import React from 'react';

interface IcoProps {
  size?: number;
  stroke?: string;
  fill?: string;
  sw?: number;
  style?: React.CSSProperties;
  viewBox?: string;
  children?: React.ReactNode;
}

const Ico = ({ d, size = 16, fill = 'none', stroke = 'currentColor', sw = 1.6, children, viewBox = '0 0 24 24', style }: IcoProps & { d?: string }) => (
  <svg width={size} height={size} viewBox={viewBox} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>
    {children || (d ? <path d={d} /> : null)}
  </svg>
);

type IconProps = Omit<IcoProps, 'children' | 'd'>;

export const Logo = (p: IconProps) => (
  <Ico {...p}>
    <path d="M4 7l8-4 8 4-8 4-8-4z" />
    <path d="M4 12l8 4 8-4" />
    <path d="M4 17l8 4 8-4" />
  </Ico>
);

export const Search = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Ico>
);

export const Save = (p: IconProps) => (
  <Ico {...p}>
    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </Ico>
);

export const Play = (p: IconProps) => (
  <Ico {...p}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </Ico>
);

export const Code = (p: IconProps) => (
  <Ico {...p}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </Ico>
);

export const Sparkles = (p: IconProps) => (
  <Ico {...p}>
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
    <path d="M5 17l.8 2.4L8.2 20l-2.4.8L5 23l-.8-2.4L2 20l2.4-.8L5 17z" />
    <path d="M19 1l.6 1.8L21.4 3l-1.8.6L19 5l-.6-1.8L16.6 3l1.8-.6L19 1z" />
  </Ico>
);

export const Pages = (p: IconProps) => (
  <Ico {...p}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </Ico>
);

export const Models = (p: IconProps) => (
  <Ico {...p}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
  </Ico>
);

export const Apis = (p: IconProps) => (
  <Ico {...p}>
    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
  </Ico>
);

export const Theme = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a10 10 0 010 20" fill="currentColor" stroke="none" />
  </Ico>
);

export const Settings = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </Ico>
);

export const Plus = (p: IconProps) => (
  <Ico {...p}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </Ico>
);

export const Chevron = (p: IconProps) => (
  <Ico {...p} d="M6 9l6 6 6-6" />
);

export const Right = (p: IconProps) => (
  <Ico {...p} d="M9 18l6-6-6-6" />
);

export const Up = (p: IconProps) => (
  <Ico {...p} d="M18 15l-6-6-6 6" />
);

export const Down = (p: IconProps) => (
  <Ico {...p} d="M6 9l6 6 6-6" />
);

export const Edit = (p: IconProps) => (
  <Ico {...p}>
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </Ico>
);

export const Trash = (p: IconProps) => (
  <Ico {...p}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </Ico>
);

export const Copy = (p: IconProps) => (
  <Ico {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </Ico>
);

export const Eye = (p: IconProps) => (
  <Ico {...p}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </Ico>
);

export const EyeOff = (p: IconProps) => (
  <Ico {...p}>
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </Ico>
);

export const Drag = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="9" cy="5" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="19" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="19" r="1" fill="currentColor" stroke="none" />
  </Ico>
);

export const Mobile = (p: IconProps) => (
  <Ico {...p}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2" />
  </Ico>
);

export const Tablet = (p: IconProps) => (
  <Ico {...p}>
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2" />
  </Ico>
);

export const Laptop = (p: IconProps) => (
  <Ico {...p}>
    <path d="M20 16V7a2 2 0 00-2-2H6a2 2 0 00-2 2v9" />
    <line x1="1" y1="16" x2="23" y2="16" />
  </Ico>
);

export const Desktop = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </Ico>
);

export const Sun = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </Ico>
);

export const Moon = (p: IconProps) => (
  <Ico {...p} d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
);

export const Undo = (p: IconProps) => (
  <Ico {...p}>
    <polyline points="9 14 4 9 9 4" />
    <path d="M20 20v-7a4 4 0 00-4-4H4" />
  </Ico>
);

export const Redo = (p: IconProps) => (
  <Ico {...p}>
    <polyline points="15 14 20 9 15 4" />
    <path d="M4 20v-7a4 4 0 014-4h12" />
  </Ico>
);

export const TextField = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <line x1="6" y1="12" x2="8" y2="12" />
  </Ico>
);

export const Textarea = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <line x1="6" y1="8" x2="18" y2="8" />
    <line x1="6" y1="12" x2="18" y2="12" />
    <line x1="6" y1="16" x2="12" y2="16" />
  </Ico>
);

export const Select = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <polyline points="16 10 12 14 8 10" />
  </Ico>
);

export const Checkbox = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <polyline points="9 12 11 14 15 10" />
  </Ico>
);

export const Radio = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
  </Ico>
);

export const Calendar = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </Ico>
);

export const Clock = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Ico>
);

export const Auto = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="8" y1="11" x2="14" y2="11" />
    <line x1="11" y1="8" x2="11" y2="14" />
  </Ico>
);

export const Multi = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="7" cy="12" r="2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    <polyline points="18 10 16 12 18 14" />
  </Ico>
);

export const Hidden = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="6" width="20" height="12" rx="2" strokeDasharray="4 2" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </Ico>
);

export const Text = (p: IconProps) => (
  <Ico {...p}>
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="4" x2="12" y2="20" />
  </Ico>
);

export const Icon = (p: IconProps) => (
  <Ico {...p}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </Ico>
);

export const Container = (p: IconProps) => (
  <Ico {...p}>
    <rect x="2" y="2" width="20" height="20" rx="3" />
    <rect x="6" y="6" width="12" height="12" rx="1" />
  </Ico>
);

export const Empty = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="5 3" />
  </Ico>
);

export const Table = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
    <line x1="9" y1="9" x2="9" y2="21" />
  </Ico>
);

export const Button = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="8" width="18" height="8" rx="4" />
    <line x1="9" y1="12" x2="15" y2="12" />
  </Ico>
);

export const Confirm = (p: IconProps) => (
  <Ico {...p}>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2" />
  </Ico>
);

export const Modal = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 3v18M3 9h18" />
    <rect x="9" y="9" width="12" height="12" fill="currentColor" fillOpacity=".15" stroke="none" />
  </Ico>
);

export const Close = (p: IconProps) => (
  <Ico {...p}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Ico>
);

export const Send = (p: IconProps) => (
  <Ico {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </Ico>
);

export const Filter = (p: IconProps) => (
  <Ico {...p}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </Ico>
);

export const Bolt = (p: IconProps) => (
  <Ico {...p} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
);

export const Sliders = (p: IconProps) => (
  <Ico {...p}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </Ico>
);

export const Branch = (p: IconProps) => (
  <Ico {...p}>
    <line x1="6" y1="3" x2="6" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 01-9 9" />
  </Ico>
);

export const Check = (p: IconProps) => (
  <Ico {...p} d="M20 6L9 17l-5-5" />
);

export const Warn = (p: IconProps) => (
  <Ico {...p}>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2" />
  </Ico>
);

export const Info = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" strokeWidth="2" />
  </Ico>
);

export const Link = (p: IconProps) => (
  <Ico {...p}>
    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
  </Ico>
);

export const Grid = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </Ico>
);

export const Maximize = (p: IconProps) => (
  <Ico {...p}>
    <path d="M8 3H5a2 2 0 00-2 2v3M21 8V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3M16 21h3a2 2 0 002-2v-3" />
  </Ico>
);

export const Refresh = (p: IconProps) => (
  <Ico {...p}>
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
  </Ico>
);

export const More = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="5" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
  </Ico>
);

export const Database = (p: IconProps) => (
  <Ico {...p}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
  </Ico>
);

export const Zap = (p: IconProps) => (
  <Ico {...p} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
);

// Map of icon name → component for dynamic usage
export const ICON_MAP: Record<string, React.ComponentType<IconProps>> = {
  Logo, Search, Save, Play, Code, Sparkles, Pages, Models, Apis, Theme, Settings,
  Plus, Chevron, Right, Up, Down, Edit, Trash, Copy, Eye, EyeOff, Drag,
  Mobile, Tablet, Laptop, Desktop, Sun, Moon, Undo, Redo,
  TextField, Textarea, Select, Checkbox, Radio, Calendar, Clock, Auto, Multi, Hidden,
  Text, Icon, Container, Empty, Table, Button, Confirm, Modal,
  Close, Send, Filter, Bolt, Sliders, Branch, Check, Warn, Info, Link, Grid, Maximize, Refresh, More,
  Database, Zap,
};
