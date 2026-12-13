// Design tokens «iOS»: un solo posto per colori, raggi, ombre, tipografia.
// Regola: superfici bianche pulite, un solo accento (blu di sistema iOS), testo
// nero quasi pieno, secondario grigio; ombre appena percettibili.
export const T = {
  accent: "#0a84ff",       // tint di sistema
  accentPress: "#0060df",
  green: "#34c759",
  red: "#ff3b30",
  orange: "#ff9f0a",
  yellow: "#ffd60a",
  purple: "#af52de",
  teal: "#30b0c7",
  ink: "#1c1c1e",          // label
  ink2: "#3a3a3c",
  mut: "#8e8e93",          // secondaryLabel
  line: "#e5e5ea",         // separator opaco
  fill: "#f2f2f7",         // systemGroupedBackground
  card: "#ffffff",
  fill2: "#efeff4",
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
