/**
 * Maestro Pizza — personaggio-guida (mascotte) + primitive di motion graphics.
 * Tutto disegnato in SVG e animato con Remotion (interpolate / spring / Easing).
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const C = {
  ink: "#08191a",
  cream: "#f6f1e4",
  lime: "#b7e64a",
  brand: "#0b6b52",
  brand2: "#12a37c",
  coral: "#e0454f",
  gold: "#f4b942",
  sky: "#2f6dbd",
  crust: "#c8791f",
  cheese: "#f6c65b",
  sauce: "#e0454f",
  pep: "#b8252f",
};

/* ---------------- helper ---------------- */
const E = Easing.bezier(0.22, 0.8, 0.3, 1);
export const tr = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: E });

/* ---------------- Maestro Pizza ---------------- */
export type PizzaMode = "wave" | "point" | "think" | "cheer" | "wink";

export const Pizza: React.FC<{
  mode?: PizzaMode;
  size?: number;
  /** 0 = fermo, 1 = parla (bocca animata) */
  talk?: number;
  delay?: number;
}> = ({ mode = "wave", size = 260, talk = 1, delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f - delay;

  const pop = spring({ frame: t, fps, config: { damping: 13, stiffness: 120, mass: 0.9 } });
  const breathe = Math.sin((f / fps) * 2.1) * 3;
  const blinkCycle = (f + delay * 3) % 92;
  const blink = blinkCycle > 84 ? 0.12 : 1;
  const mouth = talk ? 0.5 + 0.5 * Math.sin((f / fps) * 9) : 0.16;
  const armWave = mode === "wave" ? Math.sin((f / fps) * 6.4) * 26 - 12 : mode === "point" ? -46 : -6;
  const armWaveL = mode === "cheer" ? Math.sin((f / fps) * 6.4 + 1) * 22 - 30 : mode === "think" ? -18 : 8;

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `translateY(${(1 - pop) * 40 + breathe}px) scale(${0.86 + pop * 0.14})`,
        opacity: Math.min(1, pop * 1.4),
        filter: "drop-shadow(0 26px 30px rgba(0,0,0,.42))",
      }}
    >
      <svg viewBox="0 0 260 280" width={size} height={size}>
        {/* braccia */}
        <g style={{ transformOrigin: "52px 168px", transform: `rotate(${armWave}deg)` }}>
          <path d="M52 168 C30 176 22 156 14 138" stroke={C.cheese} strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="12" cy="134" r="11" fill={C.cheese} stroke={C.crust} strokeWidth="3" />
        </g>
        <g style={{ transformOrigin: "208px 168px", transform: `rotate(${-armWaveL}deg)` }}>
          <path d="M208 168 C230 176 238 156 246 138" stroke={C.cheese} strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="248" cy="134" r="11" fill={C.cheese} stroke={C.crust} strokeWidth="3" />
        </g>

        {/* corpo: pizza intera */}
        <circle cx="130" cy="160" r="92" fill={C.crust} />
        <circle cx="130" cy="160" r="82" fill={C.cheese} />
        <circle cx="130" cy="160" r="68" fill={C.sauce} opacity="0.92" />
        {/* formaggio a chiazze */}
        {[[96, 112, 15], [166, 118, 12], [112, 214, 13], [176, 196, 10], [64, 168, 9]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={C.cheese} opacity="0.95" />
        ))}
        {/* pepperoni */}
        {[[88, 148, 11], [150, 132, 10], [126, 186, 10], [178, 166, 9], [70, 196, 8], [150, 212, 8]].map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={C.pep} />
            <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.25} fill="#d94a52" opacity=".8" />
          </g>
        ))}

        {/* occhi */}
        <g>
          <ellipse cx="104" cy="152" rx="17" ry={17 * blink} fill="#fff" />
          <ellipse cx="156" cy="152" rx="17" ry={17 * blink} fill="#fff" />
          <g style={{ transform: `translate(${Math.sin(f / 26) * 3}px, ${Math.cos(f / 31) * 2}px)` }}>
            <circle cx="106" cy="154" r="7.6" fill={C.ink} />
            <circle cx="158" cy="154" r="7.6" fill={C.ink} />
            <circle cx="109" cy="150" r="2.4" fill="#fff" />
            <circle cx="161" cy="150" r="2.4" fill="#fff" />
          </g>
        </g>
        {/* sopracciglia */}
        <path d={`M90 ${132 - (mode === "think" ? 4 : 0)} q14 -8 28 -2`} stroke={C.ink} strokeWidth="4.6" strokeLinecap="round" fill="none" />
        <path d={`M142 ${130 - (mode === "think" ? 4 : 0)} q14 -6 28 2`} stroke={C.ink} strokeWidth="4.6" strokeLinecap="round" fill="none" />
        {/* guance */}
        <ellipse cx="84" cy="172" rx="10" ry="7" fill={C.coral} opacity=".5" />
        <ellipse cx="176" cy="172" rx="10" ry="7" fill={C.coral} opacity=".5" />
        {/* bocca */}
        <ellipse cx="130" cy="180" rx={11 + mouth * 7} ry={4 + mouth * 9} fill={C.ink} />
        <ellipse cx="130" cy={186 + mouth * 5} rx={6} ry={3} fill="#ff8b93" opacity={0.4 + mouth * 0.4} />
        {/* cappello da chef */}
        <g style={{ transform: `rotate(${Math.sin(f / 40) * 3}deg)`, transformOrigin: "130px 86px" }}>
          <rect x="100" y="76" width="60" height="18" rx="7" fill="#fff" />
          <circle cx="112" cy="66" r="18" fill="#fff" />
          <circle cx="148" cy="66" r="18" fill="#fff" />
          <circle cx="130" cy="54" r="20" fill="#fff" />
          <rect x="100" y="76" width="60" height="5" rx="2.5" fill="#e7e2d6" />
        </g>
        {mode === "wink" && <circle cx="156" cy="152" r="19" fill={C.sauce} opacity="0" />}
      </svg>
    </div>
  );
};

/* ---------------- fumetto (dialogo) ---------------- */
export const Bubble: React.FC<{
  it: string;
  bn?: string;
  delay?: number;
  width?: number;
  side?: "left" | "right";
  tone?: "light" | "dark";
}> = ({ it, bn, delay = 0, width = 470, side = "left", tone = "light" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 16, stiffness: 140 } });
  const words = it.split(" ");
  const light = tone === "light";
  return (
    <div
      style={{
        width,
        transform: `translateY(${(1 - p) * 22}px) scale(${0.92 + p * 0.08})`,
        opacity: p,
        transformOrigin: side === "left" ? "0% 100%" : "100% 100%",
      }}
    >
      <div
        style={{
          position: "relative",
          background: light ? "#fffdf7" : "rgba(9,32,27,.92)",
          border: `2px solid ${light ? "#e9e1cd" : "rgba(183,230,74,.35)"}`,
          borderRadius: 24,
          padding: "18px 20px",
          boxShadow: "0 22px 40px -18px rgba(0,0,0,.55)",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 7px" }}>
          {words.map((w, i) => (
            <span
              key={i}
              style={{
                fontFamily: "Outfit, ui-sans-serif, system-ui",
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: "-0.015em",
                lineHeight: 1.28,
                color: light ? "#0b1a24" : "#f4fff9",
                opacity: tr(f, delay + i * 2.4, delay + i * 2.4 + 8),
                transform: `translateY(${(1 - tr(f, delay + i * 2.4, delay + i * 2.4 + 8)) * 8}px)`,
              }}
            >
              {w}
            </span>
          ))}
        </div>
        {bn ? (
          <div
            style={{
              fontFamily: "'Hind Siliguri', ui-sans-serif, system-ui",
              fontSize: 17,
              lineHeight: 1.6,
              marginTop: 8,
              color: light ? "#5d7180" : "#a9d6c2",
              opacity: tr(f, delay + words.length * 2.4, delay + words.length * 2.4 + 12),
            }}
          >
            {bn}
          </div>
        ) : null}
        <div
          style={{
            position: "absolute",
            bottom: -13,
            [side === "left" ? "left" : "right"]: 42,
            width: 24,
            height: 24,
            background: light ? "#fffdf7" : "rgba(9,32,27,.92)",
            borderRight: `2px solid ${light ? "#e9e1cd" : "rgba(183,230,74,.35)"}`,
            borderBottom: `2px solid ${light ? "#e9e1cd" : "rgba(183,230,74,.35)"}`,
            transform: "rotate(45deg)",
          }}
        />
      </div>
    </div>
  );
};

/* ---------------- sfondo animato ---------------- */
export const Stage: React.FC<{ children: React.ReactNode; tint?: string }> = ({ children, tint = C.brand }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1100px 620px at 12% 0%, ${tint}44 0%, transparent 55%),
                     radial-gradient(900px 520px at 100% 100%, ${C.sky}33 0%, transparent 55%),
                     linear-gradient(150deg, #071c18 0%, #0a2b23 52%, #082028 100%)`,
        fontFamily: "Outfit, ui-sans-serif, system-ui",
        overflow: "hidden",
      }}
    >
      {/* griglia di punti */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,.10) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          opacity: 0.5,
          transform: `translateY(${(f * 0.25) % 34}px)`,
        }}
      />
      {/* forme fluttuanti */}
      {[
        { x: "6%", y: "16%", r: 130, c: C.lime, o: 0.1, s: 0.5 },
        { x: "84%", y: "8%", r: 90, c: C.sky, o: 0.14, s: 0.8 },
        { x: "72%", y: "76%", r: 160, c: C.brand2, o: 0.1, s: 0.4 },
        { x: "18%", y: "84%", r: 70, c: C.gold, o: 0.12, s: 0.9 },
      ].map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            top: b.y,
            width: b.r,
            height: b.r,
            borderRadius: 999,
            background: b.c,
            opacity: b.o,
            filter: "blur(6px)",
            transform: `translateY(${Math.sin(f / (24 + i * 7)) * 16 * b.s}px)`,
          }}
        />
      ))}
      {children}
    </AbsoluteFill>
  );
};

/* ---------------- testi animati ---------------- */
export const Kicker: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const f = useCurrentFrame();
  const on = tr(f, delay, delay + 12);
  return (
    <div
      style={{
        display: "inline-flex",
        alignSelf: "flex-start",
        alignItems: "center",
        gap: 9,
        border: "1.6px solid rgba(183,230,74,.45)",
        background: "rgba(183,230,74,.14)",
        color: C.lime,
        borderRadius: 999,
        padding: "9px 18px",
        fontSize: 17,
        fontWeight: 800,
        letterSpacing: ".16em",
        textTransform: "uppercase",
        opacity: on,
        transform: `translateY(${(1 - on) * 12}px)`,
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: 99, background: C.lime }} />
      {children}
    </div>
  );
};

export const Head: React.FC<{ it: string; delay?: number; size?: number }> = ({ it, delay = 6, size = 62 }) => {
  const f = useCurrentFrame();
  const words = it.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0 16px", maxWidth: 760 }}>
      {words.map((w, i) => {
        const on = tr(f, delay + i * 3, delay + i * 3 + 12);
        return (
          <span
            key={i}
            style={{
              fontFamily: "Outfit, ui-sans-serif, system-ui",
              fontSize: size,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#f6fffb",
              opacity: on,
              transform: `translateY(${(1 - on) * 26}px)`,
              display: "inline-block",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Sub: React.FC<{ bn: string; delay?: number }> = ({ bn, delay = 20 }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: "'Hind Siliguri', ui-sans-serif, system-ui",
        fontSize: 24,
        lineHeight: 1.55,
        color: "#a9d6c2",
        maxWidth: 700,
        opacity: tr(f, delay, delay + 14),
        transform: `translateY(${(1 - tr(f, delay, delay + 14)) * 14}px)`,
        marginTop: 14,
      }}
    >
      {bn}
    </div>
  );
};

export const Row: React.FC<{ icon: string; it: string; bn: string; delay?: number; accent?: string }> = ({
  icon, it, bn, delay = 0, accent = C.lime,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 15, stiffness: 130 } });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "rgba(255,255,255,.055)",
        border: "1.4px solid rgba(255,255,255,.12)",
        borderRadius: 15,
        padding: "9px 13px",
        opacity: p,
        transform: `translateX(${(1 - p) * -30}px)`,
      }}
    >
      <div
        style={{
          width: 34, height: 34, borderRadius: 10, display: "grid", placeItems: "center",
          background: `${accent}22`, border: `1.4px solid ${accent}55`, fontSize: 17, flex: "0 0 auto",
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f4fff9", letterSpacing: "-0.01em", lineHeight: 1.25 }}>{it}</div>
        <div style={{ fontFamily: "'Hind Siliguri', ui-sans-serif", fontSize: 13, color: "#9dc9b8", lineHeight: 1.4 }}>{bn}</div>
      </div>
    </div>
  );
};

/* contatore animato */
export const Counter: React.FC<{ to: number; delay?: number; suffix?: string; size?: number }> = ({ to, delay = 0, suffix = "", size = 74 }) => {
  const f = useCurrentFrame();
  const v = Math.round(tr(f, delay, delay + 32, 0, to));
  return (
    <span style={{ fontFamily: "Outfit, ui-sans-serif", fontSize: size, fontWeight: 800, color: C.lime, letterSpacing: "-0.03em" }}>
      {v}
      {suffix}
    </span>
  );
};

/* segnale stilizzato per lo sfondo delle spiegazioni */
export const SignShape: React.FC<{ kind: "pericolo" | "divieto" | "obbligo"; size?: number; delay?: number }> = ({ kind, size = 150, delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 11, stiffness: 110 } });
  const rot = kind === "pericolo" ? 0 : 0;
  return (
    <div style={{ transform: `scale(${p}) rotate(${(1 - p) * -22}deg)`, opacity: p, filter: "drop-shadow(0 18px 26px rgba(0,0,0,.45))" }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rot}deg)` }}>
        {kind === "pericolo" && (
          <>
            <path d="M50 6 L96 90 H4 Z" fill={C.coral} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
            <path d="M50 30 L82 84 H18 Z" fill="#fffdf7" />
            <path d="M50 46 l8 18 h-16 z" fill={C.ink} />
          </>
        )}
        {kind === "divieto" && (
          <>
            <circle cx="50" cy="50" r="45" fill={C.coral} />
            <circle cx="50" cy="50" r="33" fill="#fffdf7" />
            <rect x="26" y="44" width="48" height="12" rx="6" fill={C.coral} />
          </>
        )}
        {kind === "obbligo" && (
          <>
            <circle cx="50" cy="50" r="45" fill={C.sky} />
            <path d="M50 26 L68 56 H58 V76 H42 V56 H32 Z" fill="#fffdf7" />
          </>
        )}
      </svg>
    </div>
  );
};
