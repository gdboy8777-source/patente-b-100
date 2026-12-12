/**
 * Maestro Pizza — le clip (Remotion). Ogni clip è un componente che si comporta
 * come un video: ha durata propria in frame e viene riprodotta con <Player>.
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Counter, Head, Kicker, Pizza, Row, SignShape, Stage, Sub, tr } from "./primitives";

const Wipe: React.FC<{ at: number; color?: string }> = ({ at, color = "#071c18" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12, at + 24], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: color, opacity: p }} />;
};

/* ============================================================
   1) BENVENUTO
   ============================================================ */
export const Benvenuto: React.FC<{ name?: string }> = ({ name = "" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const out = interpolate(f, [128, 145], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pizzaIn = spring({ frame: f - 4, fps, config: { damping: 12, stiffness: 90 } });
  return (
    <Stage>
      <AbsoluteFill style={{ opacity: out }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 74px", gap: 46 }}>
          <div style={{ flex: "0 0 auto", transform: `translateX(${(1 - pizzaIn) * -50}px)` }}>
            <Pizza mode="wave" size={330} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Kicker delay={6}>Maestro Pizza · il tuo maestro</Kicker>
            <div style={{ height: 18 }} />
            <Head it={name ? `Ciao ${name}!` : "Ciao! Sono Maestro Pizza"} size={60} delay={14} />
            <Sub bn="আমি তোমার গাইড — মজার ছলে শেখাব, কিন্তু নিয়মগুলো একদম নিখুঁত।" delay={30} />
            <div style={{ display: "flex", gap: 14, marginTop: 28 }}>
              {["30/30", "16 giorni", "1073 domande"].map((x, i) => (
                <div
                  key={x}
                  style={{
                    padding: "10px 18px", borderRadius: 999, fontSize: 19, fontWeight: 800, color: C.lime,
                    background: "rgba(183,230,74,.14)", border: "1.4px solid rgba(183,230,74,.4)",
                    opacity: tr(f, 60 + i * 8, 72 + i * 8),
                    transform: `translateY(${(1 - tr(f, 60 + i * 8, 72 + i * 8)) * 12}px)`,
                  }}
                >
                  {x}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 74, bottom: 66 }}>
          <Bubble it="Ti mostro io come si prende 30/30." bn="চলো, ৩০/৩০ কীভাবে তুলবে সেটা আমি দেখাই।" delay={86} width={430} />
        </div>
      </AbsoluteFill>
      <Wipe at={140} />
    </Stage>
  );
};

/* ============================================================
   2) L'ESAME (i numeri)
   ============================================================ */
export const Esame: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage tint={C.sky}>
      <AbsoluteFill style={{ padding: "46px 70px" }}>
        <Kicker delay={4}>L'esame · পরীক্ষা</Kicker>
        <div style={{ height: 10 }} />
        <div style={{ maxWidth: 700 }}><Head it="30 domande. 20 minuti. 3 errori." size={40} delay={10} /></div>
        <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
          {[
            { v: 30, l: "domande", b: "প্রশ্ন", c: C.lime },
            { v: 20, l: "minuti", b: "মিনিট", c: "#7fb2f0" },
            { v: 3, l: "errori max", b: "সর্বোচ্চ ভুল", c: "#ff8b93" },
          ].map((x, i) => (
            <div
              key={x.l}
              style={{
                flex: 1, borderRadius: 16, padding: "12px 16px",
                background: "rgba(255,255,255,.06)", border: "1.4px solid rgba(255,255,255,.13)",
                opacity: tr(f, 22 + i * 5, 36 + i * 5),
                transform: `translateY(${(1 - tr(f, 22 + i * 5, 36 + i * 5)) * 16}px)`,
              }}
            >
              <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.04em", color: x.c, lineHeight: 1 }}>
                {Math.round(tr(f, 26 + i * 5, 54 + i * 5, 0, x.v))}
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".12em", color: "#cde8dd", marginTop: 5 }}>{x.l}</div>
              <div style={{ fontFamily: "'Hind Siliguri', ui-sans-serif", fontSize: 13, color: "#96c4b2" }}>{x.b}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 16, gap: 20 }}>
          <div style={{ flex: 1, display: "grid", gap: 8 }}>
            {[
              ["✋", "Il 4° errore = bocciato", "৪র্থ ভুল হলেই ফেল", "#ff8b93", 66],
              ["⏱", "Risposta non data = errore", "উত্তর না দিলেও ভুল", "#7fb2f0", 76],
              ["🔁", "2 tentativi in 6 mesi", "৬ মাসে ২ বার পরীক্ষা", C.lime, 86],
            ].map(([icon, it, bn, accent, d]) => (
              <Row key={it as string} icon={icon as string} it={it as string} bn={bn as string} accent={accent as string} delay={d as number} />
            ))}
          </div>
          <Pizza mode="point" size={158} delay={60} />
        </div>
      </AbsoluteFill>
      <Wipe at={150} />
    </Stage>
  );
};

/* ============================================================
   3) COME STUDIARE (il piano 16 giorni)
   ============================================================ */
export const Piano: React.FC = () => {
  const f = useCurrentFrame();
  const days = 16;
  const done = Math.round(tr(f, 40, 120, 0, days));
  return (
    <Stage>
      <AbsoluteFill style={{ padding: "66px 74px" }}>
        <Kicker delay={2}>Piano · ১৬ দিনের প্ল্যান</Kicker>
        <div style={{ height: 14 }} />
        <div style={{ maxWidth: 700 }}><Head it="Un passo al giorno, 16 giorni." size={46} delay={8} /></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12, marginTop: 30, maxWidth: 620 }}>
          {Array.from({ length: days }).map((_, i) => {
            const on = i < done;
            const sc = on ? spring({ frame: f - (40 + i * 4), fps: 30, config: { damping: 12 } }) : 0;
            return (
              <div
                key={i}
                style={{
                  height: 74, borderRadius: 16, display: "grid", placeItems: "center",
                  background: on ? `linear-gradient(160deg, ${C.brand2}, ${C.brand})` : "rgba(255,255,255,.06)",
                  border: `1.4px solid ${on ? "rgba(183,230,74,.45)" : "rgba(255,255,255,.1)"}`,
                  color: on ? "#f4fff9" : "#5d8377",
                  fontSize: 22, fontWeight: 800, transform: `scale(${0.9 + sc * 0.1})`,
                }}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap", maxWidth: 620 }}>
          {[
            ["📚", "Argomento nuovo", "নতুন টপিক"],
            ["🚸", "40 segnali", "৪০টি সাইন"],
            ["🎬", "3 simulazioni 3D", "৩টি ৩ডি সিমুলেশন"],
            ["✅", "1 simulazione d'esame", "১টি মক পরীক্ষা"],
          ].map(([i, it, bn], k) => (
            <div
              key={it}
              style={{
                padding: "10px 16px", borderRadius: 14, background: "rgba(255,255,255,.06)",
                border: "1.3px solid rgba(255,255,255,.12)", opacity: tr(f, 116 + k * 6, 128 + k * 6),
              }}
            >
              <span style={{ fontSize: 18 }}>{i}</span>
              <span style={{ fontSize: 17, fontWeight: 700, color: "#e9fff6", marginLeft: 8 }}>{it}</span>
              <span style={{ fontFamily: "'Hind Siliguri', ui-sans-serif", fontSize: 14, color: "#96c4b2", marginLeft: 6 }}>· {bn}</span>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", right: 52, bottom: 40 }}>
          <Pizza mode="think" size={186} />
        </div>
      </AbsoluteFill>
      <Wipe at={170} />
    </Stage>
  );
};

/* ============================================================
   4) LA DOMANDA (spiegazione vera/falso)
   ============================================================ */
const VERO_SRC: [string, string, string][] = [
  ["Con la pioggia aumenta lo spazio di frenata.", "বৃষ্টিতে ব্রেকের দূরত্ব বাড়ে।", "Art. 149 CdS"],
  ["Il triangolo si mette ad almeno 50 m.", "ট্রায়াঙ্গল কমপক্ষে ৫০ মিটার দূরে বসাও।", "Art. 162 CdS"],
  ["Le catene non danno un limite di 50.", "চেইন লাগালে ৫০-এর নিজস্ব সীমা হয় না।", "Art. 6 c.4 e CdS"],
];
const FALSO_SRC: [string, string, string][] = [
  ["Neopatentati: 130 km/h in autostrada.", "নিওপ্যাটেন্টাতো: অটোস্ট্রাডায় ১৩০।", "Art. 117 CdS"],
  ["La precedenza è sempre a chi va dritto.", "সোজা যাওয়ার গাড়িই সবসময় আগে।", "Art. 145 CdS"],
  ["Con le catene puoi fare 100 km/h.", "চেইনে ১০০ কিমি/ঘণ্টা চালানো যায়।", "Art. 6 c.4 e CdS"],
];

const Card: React.FC<{ ok: boolean; it: string; bn: string; ref_: string; delay: number }> = ({ ok, it, bn, ref_, delay }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 15, stiffness: 120 } });
  const ring = ok ? C.brand2 : C.coral;
  return (
    <div
      style={{
        borderRadius: 18, padding: "12px 15px", background: ok ? "rgba(18,163,124,.12)" : "rgba(224,69,79,.12)",
        border: `1.6px solid ${ok ? "rgba(18,163,124,.45)" : "rgba(224,69,79,.45)"}`,
        opacity: p, transform: `translateY(${(1 - p) * 26}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            width: 28, height: 28, borderRadius: 99, background: ring, color: "#fff", fontSize: 15, fontWeight: 900,
            display: "grid", placeItems: "center", flex: "0 0 auto",
          }}
        >
          {ok ? "✓" : "✗"}
        </span>
        <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: ".02em", color: ok ? "#8ff0c8" : "#ffb3b8" }}>{ok ? "VERO" : "FALSO"}</span>
        <span style={{ marginLeft: "auto", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.55)" }}>{ref_}</span>
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: "#f4fff9", marginTop: 6, lineHeight: 1.3 }}>{it}</div>
      <div style={{ fontFamily: "'Hind Siliguri', ui-sans-serif", fontSize: 15, color: "#9dc9b8", lineHeight: 1.5 }}>{bn}</div>
    </div>
  );
};

export const Spiegazione: React.FC = () => {
  return (
    <Stage tint={C.brand2}>
      <AbsoluteFill style={{ padding: "60px 74px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Kicker delay={2}>Vero o falso? · সত্য না মিথ্যা</Kicker>
          <div style={{ marginLeft: "auto" }}>
            <SignShape kind="pericolo" size={92} delay={10} />
          </div>
        </div>
        <div style={{ marginTop: 10, maxWidth: 720 }}>
          <Head it="Riconosci il tranello." size={44} delay={14} />
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 14, alignItems: "flex-start" }}>
          <div style={{ flex: 1, display: "grid", gap: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: ".16em", textTransform: "uppercase", color: "#8ff0c8" }}>VERO</div>
            {VERO_SRC.slice(0, 2).map(([it, bn, r], i) => (
              <Card key={it} ok it={it} bn={bn} ref_={r} delay={36 + i * 10} />
            ))}
          </div>
          <div style={{ width: 150, display: "grid", placeItems: "center", paddingTop: 26 }}>
            <Pizza mode="cheer" size={150} delay={26} />
          </div>
          <div style={{ flex: 1, display: "grid", gap: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: ".16em", textTransform: "uppercase", color: "#ffb3b8" }}>FALSO</div>
            {FALSO_SRC.slice(0, 2).map(([it, bn, r], i) => (
              <Card key={it} ok={false} it={it} bn={bn} ref_={r} delay={42 + i * 10} />
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", left: 74, bottom: 26 }}>
          <Bubble it="Sempre? Mai? → quasi sempre FALSO." bn="‘সবসময়’, ‘কখনোই’ — প্রায় সবই মিথ্যা।" delay={64} width={520} />
        </div>
      </AbsoluteFill>
      <Wipe at={178} />
    </Stage>
  );
};

/* ============================================================
   5) LA SIMULAZIONE (3D)
   ============================================================ */
export const Simulazione: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const carX = tr(f, 8, 66, -110, 596);
  const light = f < 124 ? "rosso" : f < 138 ? "giallo" : "verde";
  const lc = light === "rosso" ? C.coral : light === "giallo" ? C.gold : C.brand2;
  const bump = spring({ frame: f - 96, fps, config: { damping: 12 } });
  return (
    <Stage tint={C.sky}>
      <AbsoluteFill style={{ padding: "38px 68px" }}>
        <Kicker delay={2}>Simulazione · সিমুলেশন</Kicker>
        <div style={{ height: 8 }} />
        <div style={{ maxWidth: 640 }}><Head it="20 situazioni, in 3D." size={38} delay={8} /></div>

        <div style={{ marginTop: 14, height: 168, borderRadius: 18, position: "relative", overflow: "hidden",
          background: "linear-gradient(180deg,#12332c 0%,#0e2a25 100%)", border: "1.4px solid rgba(255,255,255,.12)" }}>
          {/* prato + strada */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(600px 200px at 70% 0%, rgba(18,163,124,.18), transparent 60%)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 66, height: 74, background: "#39474e" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 101, height: 3, background: "rgba(255,255,255,.5)" }} />
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: ((i * 62 - (f * 1.4) % 62) + "px"), top: 100, width: 30, height: 4, borderRadius: 2, background: "rgba(255,255,255,.85)" }} />
          ))}
          {/* semaforo */}
          <div style={{ position: "absolute", right: 96, top: 18, width: 40, padding: 5, borderRadius: 11, background: "#081820", border: "1.4px solid rgba(255,255,255,.2)" }}>
            {["rosso", "giallo", "verde"].map((k) => {
              const on = light === k;
              return <div key={k} style={{ width: 28, height: 28, borderRadius: 99, margin: "3px auto",
                background: on ? lc : "rgba(255,255,255,.08)", boxShadow: on ? `0 0 18px ${lc}` : "none", transition: "none" }} />;
            })}
          </div>
          {/* auto */}
          <div style={{ position: "absolute", left: carX, top: 88, width: 78 }}>
            <svg viewBox="0 0 96 44" width={78} height={36}>
              <rect x="4" y="16" width="88" height="22" rx="9" fill={C.sky} />
              <path d="M24 17 L34 5 H62 L72 17 Z" fill="#7fb2f0" />
              <rect x="36" y="8" width="22" height="8" rx="3" fill="rgba(255,255,255,.55)" />
              <circle cx="26" cy="39" r="8" fill="#0e1c23" stroke="#cfe0ea" strokeWidth="2" />
              <circle cx="70" cy="39" r="8" fill="#0e1c23" stroke="#cfe0ea" strokeWidth="2" />
              <circle cx="89" cy="23" r="3.2" fill="#fff6c9" />
            </svg>
          </div>
          <div style={{ position: "absolute", left: 18, top: 14, fontSize: 12, fontWeight: 900, letterSpacing: ".16em", textTransform: "uppercase", color: lc }}>
            {light}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 14, alignItems: "center" }}>
          <Pizza mode="point" size={120} delay={24} />
          <div style={{ transform: `translateY(${(1 - bump) * 14}px)`, opacity: Math.min(1, bump * 1.3) }}>
            <Bubble it="Rosso: mi fermo, anche se è libero." bn="লাল মানে থামি — রাস্তা খালি হলেও।" delay={76} width={520} />
          </div>
        </div>
      </AbsoluteFill>
      <Wipe at={156} />
    </Stage>
  );
};

/* ============================================================
   6) IL GIORNO DELL'ESAME (checklist) + chiusura
   ============================================================ */
export const EsameDay: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items: [string, string][] = [
    ["Documento + foglio rosa", "ডকুমেন্ট + ফোলিও রোজা"],
    ["Arriva 30 minuti prima", "৩০ মিনিট আগে পৌঁছাও"],
    ["Leggi ogni parola: sempre, mai, solo", "প্রতিটি শব্দ পড়ো"],
    ["Non lasciare domande vuote", "কোনো প্রশ্ন খালি রাখো না"],
  ];
  return (
    <Stage tint={C.lime}>
      <AbsoluteFill style={{ padding: "60px 74px" }}>
        <Kicker delay={2}>Il giorno dell'esame · পরীক্ষার দিন</Kicker>
        <div style={{ height: 12 }} />
        <div style={{ maxWidth: 640 }}><Head it="Sei pronto quando 5 mock filano." size={44} delay={8} /></div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, maxWidth: 540 }}>
          {items.map(([it, bn], i) => {
            const d = 26 + i * 12;
            const p = spring({ frame: f - d, fps, config: { damping: 14, stiffness: 120 } });
            const tick = spring({ frame: f - d - 8, fps, config: { damping: 10 } });
            return (
              <div
                key={it}
                style={{
                  display: "flex", gap: 14, alignItems: "center", padding: "13px 16px", borderRadius: 16,
                  background: "rgba(255,255,255,.06)", border: "1.3px solid rgba(255,255,255,.12)",
                  opacity: p, transform: `translateX(${(1 - p) * -26}px)`,
                }}
              >
                <span
                  style={{
                    width: 30, height: 30, borderRadius: 10, display: "grid", placeItems: "center",
                    background: C.brand2, color: "#04120d", fontSize: 16, fontWeight: 900, transform: `scale(${tick})`,
                  }}
                >
                  ✓
                </span>
                <span>
                  <span style={{ display: "block", fontSize: 21, fontWeight: 700, color: "#f4fff9" }}>{it}</span>
                  <span style={{ display: "block", fontFamily: "'Hind Siliguri', ui-sans-serif", fontSize: 15, color: "#9dc9b8" }}>{bn}</span>
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", right: 54, bottom: 40 }}>
          <Pizza mode="wink" size={200} delay={30} />
        </div>
        <div style={{ position: "absolute", right: 250, bottom: 62 }}>
          <Bubble it="Ci vediamo dentro: 30/30." bn="পরীক্ষার হলে দেখা হবে — ৩০/৩০ নিয়ে।" delay={96} width={300} side="right" />
        </div>
      </AbsoluteFill>
      <Wipe at={166} />
    </Stage>
  );
};

/* ============================================================
   CHIUSURA: 30/30
   ============================================================ */
export const Finale: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 4, fps, config: { damping: 11, stiffness: 90 } });
  return (
    <Stage tint={C.lime}>
      <AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center", transform: `scale(${0.9 + p * 0.1})`, opacity: p }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
            <Pizza mode="cheer" size={250} />
          </div>
          <div style={{ fontFamily: "Outfit, ui-sans-serif", fontSize: 104, fontWeight: 900, letterSpacing: "-0.05em", color: C.lime, lineHeight: 1 }}>
            <Counter to={30} delay={10} />/<span style={{ color: "#f4fff9" }}>30</span>
          </div>
          <div style={{ fontFamily: "'Hind Siliguri', ui-sans-serif", fontSize: 26, color: "#cde8dd", marginTop: 10 }}>
            তুমিই পারবে — আজ থেকেই শুরু।
          </div>
          <div style={{ marginTop: 18, fontSize: 18, fontWeight: 800, letterSpacing: ".16em", textTransform: "uppercase", color: "rgba(255,255,255,.5)" }}>
            Patente B · Maestro Pizza
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
