// Design tokens «iOS»: un solo posto per colori, raggi, ombre, tipografia.
// Regola: superfici bianche pulite, un solo accento (blu di sistema iOS), testo
// nero quasi pieno, secondario grigio; ombre appena percettibili.
export const T = {
  accent: "#58CC02",       // tint di sistema
  accentPress: "#46A302",
  blue: "#1CB0F6",
  green: "#58CC02",
  red: "#FF4B4B",
  orange: "#FF9600",
  yellow: "#FFC800",
  purple: "#CE82FF",
  teal: "#1CB0F6",
  ink: "#3C3C3C",          // label
  ink2: "#4B4B4B",
  mut: "#AFAFAF",          // secondaryLabel
  line: "#E5E5E5",         // separator opaco
  fill: "#F7F7F7",         // systemGroupedBackground
  card: "#ffffff",
  fill2: "#EAEAEA",
};

export const FONT = {
  sans: '"Inter","SF Pro Display",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
  bn: '"Hind Siliguri","Noto Sans Bengali",ui-sans-serif,system-ui,sans-serif',
  mono: 'ui-monospace,"SF Mono",Menlo,monospace',
};

export const R = { card: 18, big: 26, pill: 999, control: 12 };

export const SHADOW = {
  card: "0 0.5px 0 rgba(0,0,0,.04), 0 1px 2px rgba(0,0,0,.05)",
  raised: "0 6px 18px -10px rgba(0,0,0,.28), 0 1px 2px rgba(0,0,0,.06)",
  sheet: "0 -10px 40px -18px rgba(0,0,0,.35)",
};

export const roleColor = (r: number | null) =>
  r === null ? T.line : r >= 0.8 ? T.green : r >= 0.55 ? T.orange : T.red;
