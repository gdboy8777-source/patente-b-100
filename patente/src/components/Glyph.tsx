// Icone disegnate a mano (stile SF Symbols): niente emoji nelle superfici di sistema.
export type GlyphName =
  | "chart" | "clock" | "cap" | "light" | "headphones" | "hook" | "calendar" | "film"
  | "book" | "list" | "check" | "brain" | "car" | "map" | "target" | "notebook" | "sprout" | "gear" | "sign" | "play" | "dice";

const P: Record<GlyphName, string> = {
  chart: "M4 20V11M10 20V4M16 20v-6M22 20H2",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7.5V12l3.2 2",
  cap: "M2.5 8.5L12 4l9.5 4.5L12 13 2.5 8.5zM6 10.6V16c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6v-5.4",
  light: "M8 3h8v13H8zM9.5 6h5M9.5 9h5M9.5 12h5M12 16v5",
  headphones: "M4 15v-3a8 8 0 0116 0v3M4 14h2.5v6H5a1 1 0 01-1-1zM20 14h-2.5v6H19a1 1 0 001-1z",
  hook: "M12 7a2.6 2.6 0 100-5.2A2.6 2.6 0 0012 7zM12 7v8.5c0 3-2.2 5-5 5s-4.6-1.8-4.6-4c0-1.9 1.3-3.2 3-3.2 1.6 0 2.6 1 2.6 2.2",
  calendar: "M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v11a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 17.5zM4 9.5h16M8 2.5v3M16 2.5v3",
  film: "M3 6.5A2.5 2.5 0 015.5 4h13A2.5 2.5 0 0121 6.5v11A2.5 2.5 0 0118.5 20h-13A2.5 2.5 0 013 17.5zM7.5 4v16M16.5 4v16M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21",
  book: "M4 6.5A2.5 2.5 0 016.5 4H19v13H6.5A2.5 2.5 0 004 19.5zM4 17.5V20h15",
  list: "M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01",
  brain: "M9 4.5a3 3 0 00-3 3 3 3 0 00-1 5.7V16a3 3 0 003 3h1.5V4.5zM15 4.5a3 3 0 013 3 3 3 0 011 5.7V16a3 3 0 01-3 3h-1.5V4.5z",
  car: "M4 15l1.6-5A3 3 0 018.5 8h7a3 3 0 012.9 2l1.6 5M3 15h18v3.5H3zM7 18.5h2M15 18.5h2",
  map: "M9 4L3.5 6.5v13L9 17l6 2.5 5.5-2.5v-13L15 6.5 9 4zM9 4v13M15 6.5v13",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  notebook: "M5 4.5h13a1.5 1.5 0 011.5 1.5v12a1.5 1.5 0 01-1.5 1.5H5zM5 4.5A1.5 1.5 0 003.5 6v12A1.5 1.5 0 005 19.5M8.5 8.5h7M8.5 12h7",
  sprout: "M12 21v-7M12 14c-4.5 0-7-2.4-7-7 4.5 0 7 2.4 7 7zM12 14c0-4.6 2.5-7 7-7 0 4.6-2.5 7-7 7z",
  gear: "M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-2.9 1.2 2 2 0 11-4 0 1.7 1.7 0 00-2.9-1.2l-.1.1a2 2 0 11-2.8-2.8l.1-.1A1.7 1.7 0 002 15a2 2 0 010-4 1.7 1.7 0 001.2-2.9l-.1-.1a2 2 0 112.8-2.8l.1.1A1.7 1.7 0 009 4.1V4a2 2 0 014 0 1.7 1.7 0 002.9 1.2l.1-.1a2 2 0 112.8 2.8l-.1.1A1.7 1.7 0 0022 11a2 2 0 010 4z",
  sign: "M12 2.5l9.5 9.5L12 21.5 2.5 12 12 2.5zM12 8.5v5M12 16.5h.01",
  check: "M12 21a9 9 0 100-18 9 9 0 000 18zM7.8 12.3l2.9 2.9 5.5-5.8",
  play: "M8 5.5v13l11-6.5z",
  dice: "M5 4.5h14A1.5 1.5 0 0120.5 6v12a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 18V6A1.5 1.5 0 015 4.5zM8 9h.01M12 12h.01M16 15h.01M16 9h.01M8 15h.01",
};

export default function Glyph({ n, size = 20, color = "#AFAFAF", stroke = 1.7 }: { n: GlyphName; size?: number; color?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={P[n]} />
    </svg>
  );
}
