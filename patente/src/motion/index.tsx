/**
 * Motion layer.
 *  · Le clip sono vere composizioni Remotion (7 lezioni animate, <Player>).
 *  · Le micro-animazioni dell'interfaccia usano CSS (nessun hook Remotion fuori
 *    dal Player, che è un vincolo di Remotion).
 *  · Maestro Pizza animato in-app = una composizione Remotion dedicata (PizzaLive).
 */
import React, { useEffect, useRef, useState } from "react";
import { Player } from "@remotion/player";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Benvenuto, Esame, EsameDay, Finale, Piano, Simulazione, Spiegazione } from "./clips";
import { Pizza, type PizzaMode } from "./primitives";

export type ClipId = "benvenuto" | "esame" | "piano" | "domanda" | "simulazione" | "esameday" | "finale";

const CLIPS: Record<ClipId, { comp: React.FC<any>; frames: number; label: string; bn: string; why: string; whyBn: string }> = {
  benvenuto: {
    comp: Benvenuto, frames: 150, label: "Benvenuto", bn: "স্বাগতম",
    why: "Chi sono io e come funziona questo corso.", whyBn: "আমি কে আর কোর্সটা কীভাবে চলবে।",
  },
  esame: {
    comp: Esame, frames: 160, label: "L'esame", bn: "পরীক্ষার নিয়ম",
    why: "30 domande, 20 minuti, 4° errore = bocciato.", whyBn: "৩০ প্রশ্ন, ২০ মিনিট, ৪র্থ ভুল = ফেল।",
  },
  piano: {
    comp: Piano, frames: 178, label: "Il piano", bn: "১৬ দিনের প্ল্যান",
    why: "Come studiare: un passo al giorno per 16 giorni.", whyBn: "১৬ দিনে প্রতিদিন এক ধাপ।",
  },
  domanda: {
    comp: Spiegazione, frames: 186, label: "Vero o falso", bn: "সত্য/মিথ্যা",
    why: "Le trappole: sempre, mai, nessun → quasi sempre FALSO.", whyBn: "‘সবসময়’, ‘কখনোই’ — প্রায় সবই মিথ্যা।",
  },
  simulazione: {
    comp: Simulazione, frames: 164, label: "In 3D", bn: "সিমুলেশন",
    why: "Semaforo rosso = stop, anche a strada libera.", whyBn: "লাল বাতি = থামো, রাস্তা খালি হলেও।",
  },
  esameday: {
    comp: EsameDay, frames: 172, label: "Il giorno X", bn: "পরীক্ষার দিন",
    why: "Cosa portare e come leggere le domande.", whyBn: "কী নিয়ে যাবে, প্রশ্ন কীভাবে পড়বে।",
  },
  finale: {
    comp: Finale, frames: 120, label: "30/30", bn: "লক্ষ্য",
    why: "L'obiettivo: 30 su 30.", whyBn: "লক্ষ্য: ৩০-এ ৩০।",
  },
};

export const CLIP_ORDER: ClipId[] = ["benvenuto", "esame", "piano", "domanda", "simulazione", "esameday", "finale"];
export const clipMeta = (id: ClipId) => CLIPS[id];
export const clipSeconds = (id: ClipId) => Math.round(CLIPS[id].frames / 30);

/** Player Remotion 16:9 con controlli, autoplay e loop. */
export const Clip: React.FC<{ id: ClipId; height?: number; loop?: boolean }> = ({ id, height = 232, loop = true }) => {
  const c = CLIPS[id];
  return (
    <div className="rounded-[16px] overflow-hidden bg-[#071c18]" style={{ height }}>
      <Player
        component={c.comp as any}
        durationInFrames={c.frames}
        fps={30}
        compositionWidth={960}
        compositionHeight={540}
        autoPlay
        loop={loop}
        controls
        style={{ width: "100%", height: "100%" }}
        acknowledgeRemotionLicense
      />
    </div>
  );
};

/* ---------- Maestro Pizza come composizione Remotion (per l'interfaccia) ---------- */
const PizzaLive: React.FC<{ mode: PizzaMode }> = ({ mode }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 110 } });
  return (
    <AbsoluteFill style={{ display: "grid", placeItems: "center", background: "transparent" }}>
      <div style={{ transform: `scale(${0.78 + s * 0.22})`, transformOrigin: "50% 92%" }}>
        <Pizza mode={mode} size={250} />
      </div>
    </AbsoluteFill>
  );
};

export const Mascot: React.FC<{ mode?: PizzaMode; size?: number; className?: string }> = ({ mode = "wave", size = 92, className }) => (
  <div className={className} style={{ width: size, height: size * 1.076, flex: "0 0 auto" }}>
    <Player
      component={PizzaLive}
      inputProps={{ mode }}
      durationInFrames={150}
      fps={30}
      compositionWidth={250}
      compositionHeight={269}
      autoPlay
      loop
      style={{ width: "100%", height: "100%", background: "transparent" }}
      acknowledgeRemotionLicense
      clickToPlay={false}
      doubleClickToFullscreen={false}
      controls={false}
    />
  </div>
);

/* ---------- micro-animazioni (CSS, sicure fuori dal Player) ---------- */
export const CountUp: React.FC<{ to: number; dur?: number; suffix?: string; className?: string }> = ({ to, dur = 700, suffix = "", className }) => {
  const [v, setV] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [to, dur]);
  return <span className={className}>{v}{suffix}</span>;
};

export const GrowBar: React.FC<{ v: number; gradient?: string; delay?: number }> = ({ v, gradient, delay = 60 }) => {
  const [w, setW] = useState(0);
  useEffect(() => { const id = setTimeout(() => setW(Math.max(0, Math.min(1, v))), delay); return () => clearTimeout(id); }, [v, delay]);
  return (
    <div className="h-full rounded-full transition-[width] duration-700 ease-out"
      style={{ width: `${w * 100}%`, background: gradient || "linear-gradient(90deg,#58CC02,#58CC02)" }} />
  );
};

export const PopIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className }) => (
  <div className={(className || "") + " pop"} style={{ animationDelay: `${delay}ms` }}>{children}</div>
);
