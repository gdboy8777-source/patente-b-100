import React, { useEffect, useMemo, useRef } from "react";
import { AbsoluteFill, continueRender, delayRender, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SimScene } from "../../patente/src/three/sim3d";

export type Sim3DProps = {
  kind: string;
  v?: string;
  it: string;
  bn: string;
  rule: string;
  steps: [string, string][];
};

// Math.random() è vietato nei render Remotion (ogni frame sarebbe diverso) → PRNG con seme fisso
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FONT = '"Noto Sans Bengali", "Noto Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

export const Sim3D: React.FC<Sim3DProps> = ({ kind, v, it, bn, rule, steps }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<any>(null);
  const handle = useMemo(() => delayRender(`3D frame ${frame}`), [frame]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (!sceneRef.current) {
      const realRandom = Math.random;
      Math.random = mulberry32(20260101);
      try {
        const sc = new SimScene(canvasRef.current, { manual: true });
        sc.load(kind, v);
        sceneRef.current = sc;
      } finally {
        Math.random = realRandom;
      }
    }
    const sc = sceneRef.current;
    // tutto lo scenario (sc.T secondi) scorre lungo la durata della composizione
    sc.renderAt((frame / durationInFrames) * sc.T, width, height);
    continueRender(handle);
  }, [frame, handle, kind, v, width, height, durationInFrames]);

  useEffect(() => () => { sceneRef.current?.dispose?.(); sceneRef.current = null; }, []);

  // sovraimpressioni: titolo (spring) + passi (uno ogni ~1 s)
  const enter = spring({ frame, fps, config: { damping: 200 } });
  const titleY = interpolate(enter, [0, 1], [-60, 0]);
  const stepStart = 40;
  const stepGap = Math.max(18, Math.floor((durationInFrames - stepStart - 20) / Math.max(1, steps.length)));
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#cfe3f2", fontFamily: FONT }}>
      <canvas ref={canvasRef} width={width} height={height} style={{ width, height, display: "block" }} />
      <div
        style={{
          position: "absolute", top: 36, left: 48, right: 48, padding: "18px 28px", borderRadius: 18,
          background: "rgba(11, 92, 59, 0.92)", color: "#fff", transform: `translateY(${titleY}px)`, opacity: enter,
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>{it}</div>
        <div style={{ fontSize: 40, opacity: 0.92, marginTop: 6 }}>{bn}</div>
      </div>
      <div style={{ position: "absolute", left: 48, bottom: 44, width: 980, opacity: fadeOut }}>
        {steps.map(([sit, sbn], i) => {
          const t = spring({ frame: frame - (stepStart + i * stepGap), fps, config: { damping: 200 } });
          return (
            <div
              key={i}
              style={{
                marginTop: 10, padding: "10px 22px", borderRadius: 14, background: "rgba(255,255,255,0.94)", color: "#0f172a",
                opacity: t, transform: `translateX(${interpolate(t, [0, 1], [-80, 0])}px)`, fontSize: 30, lineHeight: 1.25,
              }}
            >
              <b>{i + 1}. {sit}</b>
              <span style={{ color: "#475569" }}> · {sbn}</span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute", right: 48, bottom: 44, padding: "10px 20px", borderRadius: 12,
          background: "rgba(15, 23, 42, 0.85)", color: "#fff", fontSize: 28, opacity: fadeOut,
        }}
      >
        📖 {rule}
      </div>
    </AbsoluteFill>
  );
};
