import React from "react";
import { Composition } from "remotion";
import { SIMS } from "../../patente/src/data/sims";
import { Sim3D, type Sim3DProps } from "./Sim3D";

// id composizione → id simulazione dell'app (patente/src/data/sims.ts)
export const COMPS: { id: string; sim: string }[] = [
  { id: "S3-Incrocio", sim: "s01" },
  { id: "S3-Stop", sim: "s03" },
  { id: "S3-Semaforo", sim: "s04" },
  { id: "S3-Rotatoria", sim: "s07" },
  { id: "S3-Sorpasso", sim: "s10" },
  { id: "S3-Ciclista", sim: "s09" },
  { id: "S3-Pioggia", sim: "s16" },
  { id: "S3-Incidente", sim: "s20" },
  { id: "S3-Highway", sim: "s11" },
];

export const FPS = 30;
export const FRAMES = 180; // 6 s — l'intero scenario (≈11 s nell'app) è compresso in 6 s

export const RemotionRoot: React.FC = () => (
  <>
    {COMPS.map(({ id, sim }) => {
      const s = SIMS.find((x) => x.id === sim);
      if (!s) throw new Error(`Simulazione ${sim} non trovata`);
      const props: Sim3DProps = { kind: s.kind, v: s.v, it: s.it, bn: s.bn, rule: s.rule, steps: s.steps };
      return (
        <Composition
          key={id}
          id={id}
          component={Sim3D}
          durationInFrames={FRAMES}
          fps={FPS}
          width={1920}
          height={1080}
          defaultProps={props}
        />
      );
    })}
  </>
);
