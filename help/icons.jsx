// Small line-icon set (24×24, 1.5 stroke). Names are used by the topic registry (`icon`).
const P = {
  dashboard: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
  orders: 'M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21zM9.5 8h5M9.5 11.5h5M9.5 15h3',
  dish: 'M3 15h18M5 15a7 7 0 0 1 14 0M12 8V6M10 6h4M4 18h16',
  table: 'M3 9h18M5 9v10M19 9v10M8 9l1-4h6l1 4',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18h2M18 18h2v2M17 17h1',
  car: 'M5 16h14M6 16l1.5-5h9L18 16M5 16v3h2v-2M19 16v3h-2v-2M8 13.5h.01M16 13.5h.01',
  box: 'M3 8l9-5 9 5-9 5zM3 8v8l9 5 9-5V8M12 13v8',
  stock: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  truck: 'M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01',
  adjust: 'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',
  clipboard: 'M8 4h8v3H8zM6 5H5v16h14V5h-1M9 12l2 2 4-4',
  transfer: 'M4 8h13l-3-3M20 16H7l3 3',
  leaf: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7',
  recipe: 'M6 3h10l3 3v15H6zM9 9h7M9 13h7M9 17h4',
  pot: 'M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM2 10h2M20 10h2M9 7c0-1 1-1 1-2M14 7c0-1 1-1 1-2',
  vendor: 'M3 9l2-5h14l2 5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v7h14v-7M10 20v-4h4v4',
  shelf: 'M4 3v18M20 3v18M4 8h16M4 14h16M4 20h16',
  bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 20a6 6 0 0 0-3-5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  chart: 'M4 4v16h16M8 16v-5M12 16V8M16 16v-3',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  report: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  scale: 'M12 4v16M5 20h14M4 9l3-5 3 5a3 3 0 0 1-6 0zM14 9l3-5 3 5a3 3 0 0 1-6 0zM7 4h10',
  card: 'M3 6h18v12H3zM3 10h18M7 15h3',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z',
  calendar: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',
  refund: 'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',
  chat: 'M4 5h16v11H9l-5 4z',
  tag: 'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',
  gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1-3-5-4-5-1.5S12 7 12 7zM12 7c1-3 5-4 5-1.5S12 7 12 7z',
  zone: 'M3 5h8v6H3zM13 5h8v14h-8zM3 13h8v6H3z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.5-1.5L16.8 5l-3-1-1 2h-1.6l-1-2-3 1 .3 1.8L6 8.3 4 8l-1 3 2 1v1.6L3 15l1 3 2-.3 1.5 1.5L7.2 21l3 1 1-2h1.6l1 2 3-1-.3-1.8 1.5-1.5 2 .3 1-3-2-1z',
  rocket: 'M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M9 15l-3-3c2-6 7-9 14-9 0 7-3 12-9 14zM14 10h.01',
  launch: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7',
  // controls
  play: 'M7 4.5v15l13-7.5z',
  pause: 'M7 4h3.5v16H7zM13.5 4H17v16h-3.5z',
  replay: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
  next: 'M9 5l7 7-7 7',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  arrowBack: 'M20 12H5M11 6l-6 6 6 6',
  sound: 'M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
  muted: 'M4 9h4l5-4v14l-5-4H4zM16 9l6 6M22 9l-6 6',
  chevron: 'M6 9l6 6 6-6',
  help: 'M9.2 9a2.9 2.9 0 1 1 4.2 2.6c-.9.5-1.4 1.2-1.4 2.2v.7M12 17.5h.01',
};

export function Icon({ name, size = 20, stroke = 1.5, fill = false, className, style }) {
  const d = P[name] || P.help;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? 'none' : 'currentColor'}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <path d={d} />
    </svg>
  );
}

export const ICON_NAMES = Object.keys(P);
