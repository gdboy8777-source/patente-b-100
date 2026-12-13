import { useState } from "react";
import { PLAN, ROUTINE, topicName } from "../data/core";
import { SIMS } from "../data/sims";
import { LESSONS } from "../data/lessons";
import { MAESTRO, MAESTRO_RULES } from "../data/voiceMaestro";
import { player, usePlayer } from "../lib/player";
import { dayNumber, update, useStore } from "../lib/store";
import { Bar, Btn, Card, Ring } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Piano({ go }: { go: Go }) {
  const s = useStore(); const today = dayNumber(s);
  const [open, setOpen] = useState<number>(today);
  const totalTasks = PLAN.length * ROUTINE.length;
  const pl = usePlayer();
  // audio del giorno: il capitolo della lezione + una regola (rotazione sulle 18)
  const dayCaps = (dn: number) => {
    const L = LESSONS.find((l) => l.n === dn);
    const cap = MAESTRO.find((c) => L && c.id === L.audio);
    const rule = MAESTRO_RULES[(dn - 1) % MAESTRO_RULES.length];
    return [cap, rule].filter(Boolean) as { src: string; bn: string; it: string; dur: string; id?: string }[];
  };
  const totalDone = Object.values(s.done).filter(Boolean).length;
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 py-4 text-white">
          <div className="relative flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFD60A]" /> Piano · প্ল্যান
              </div>
              <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">16 giorni</h1>
              <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">দিন {today} · প্রতিদিন পাঁচটি ধাপ</p>
            </div>
            <Ring v={totalDone / totalTasks} size={72} stroke={8} color="#FFD60A">
              <div className="text-center">
                <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-extrabold leading-none tnum">{Math.round((totalDone / totalTasks) * 100)}%</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#a9d6c2]">totale</div>
              </div>
            </Ring>
          </div>
          <div className="relative mt-3 rounded-[14px] bg-white/10 border border-white/15 px-3 py-2 flex items-center gap-2">
            <span className="text-[11.5px] font-semibold text-[#d9f7e9]">Inizio · শুরু</span>
            <input type="date" value={s.start} onChange={(e) => update((x) => { x.start = e.target.value; })}
              className="ml-auto min-h-[34px] rounded-[9px] bg-white/95 px-2 text-[12.5px] font-semibold text-[#1C1C1E] border-0 outline-none" />
          </div>
        </div>
      </Card>

      <div className="space-y-2.5">
        {PLAN.map((d) => {
          const ids = ROUTINE.map((_, i) => `d${d.n}t${i + 1}`);
          const dn = ids.filter((i) => s.done[i]).length;
          const isToday = d.n === today, isPast = d.n < today, full = dn === ids.length;
          const isOpen = open === d.n;
          return (
            <Card key={d.n} className={`!p-0 overflow-hidden ${isToday ? "!border-[#34C759] shadow-[0_0_0_2px_rgba(18,163,124,.18),0_14px_30px_-22px_rgba(11,107,82,.9)]" : ""}`}>
              <button className="w-full text-left min-h-[44px] px-3 py-3" onClick={() => setOpen(isOpen ? 0 : d.n)} aria-expanded={isOpen}>
                <div className="flex items-center gap-3">
                  <div className={`relative w-[46px] h-[46px] rounded-[15px] grid place-items-center shrink-0 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-extrabold text-[17px] tnum ${
                    full ? "bg-[#34C759] text-white" : isToday ? "mesh text-white" : isPast ? "bg-[#F2F2F7] text-[#A1A1A6]" : "bg-[#f4f8f6] text-[#48484A]"
                  }`}>
                    {full ? <svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg> : d.n}
                    {isToday && !full ? <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 h-[3px] w-4 rounded-full bg-[#FFD60A]" /> : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      {isToday && <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0A84FF] bg-[#EEF4FF] rounded-full px-1.5 py-[1px]">oggi</span>}
                      {isPast && !full && <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#c98a12] bg-[#fdf3dd] rounded-full px-1.5 py-[1px]">in ritardo</span>}
                    </div>
                    <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14px] font-semibold leading-tight text-[#1C1C1E]">{d.it}</div>
                    <div className="text-[12px] text-[#8E8E93] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{d.bn}</div>
                  </div>
                  <div className="shrink-0 w-[52px] text-right">
                    <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold tnum text-[#0A84FF]">{dn}/{ids.length}</div>
                    <div className="mt-1"><Bar v={dn / ids.length} h={4} /></div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" stroke="#A1A1A6" strokeWidth="2.4" strokeLinecap="round" /></svg>
                </div>
              </button>
              {isOpen && (
                <div className="px-3 pb-3 rise">
                  {(() => {
                    const caps = dayCaps(d.n);
                    if (!caps.length) return null;
                    const total = caps.reduce((a, c) => a + (Number(String(c.dur).split(":")[0]) * 60 + Number(String(c.dur).split(":")[1]) || 0), 0);
                    const cur = pl.track && caps.some((c) => c.src === pl.track!.src) && pl.playing;
                    return (
                      <div className="mb-2.5 rounded-[13px] border border-[#CFE0F5] bg-[#f4fbf7] p-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#34C759]">মাস্টার · দিন {d.n}</span>
                          <span className="ml-auto text-[10px] text-[#A1A1A6] tnum">{caps.length} ট্র্যাক · {Math.round(total / 60)} মিনিট</span>
                        </div>
                        <div className="mt-1 space-y-1">
                          {caps.map((c) => (
                            <button key={c.src.slice(-24)} onClick={() => player.play(c.src, c.bn, c.it, "capitolo")}
                              className="press w-full flex items-center gap-2 text-left rounded-[9px] bg-white border border-[#e2eee8] px-2 py-1.5">
                              <span className={`w-6 h-6 shrink-0 rounded-full grid place-items-center text-[9px] ${cur && pl.track?.src === c.src ? "bg-[#FFD60A] text-[#0B1220]" : "bg-[#0A84FF] text-white"}`}>▶</span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[11.5px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#1C1C1E] truncate">{c.bn}</span>
                                <span className="block text-[10px] text-[#A1A1A6] truncate">{c.it}</span>
                              </span>
                              <span className="text-[10px] text-[#A1A1A6] tnum shrink-0">{c.dur}</span>
                            </button>
                          ))}
                        </div>
                        <button onClick={() => player.playAll(caps.map((c) => ({ src: c.src, title: c.bn, sub: c.it, kind: "capitolo" as const })))}
                          className="press mt-1.5 w-full min-h-[34px] rounded-[9px] bg-[#0A84FF] text-white text-[11.5px] font-bold">
                          ▶ দিনের সব অডিও একসাথে
                        </button>
                      </div>
                    );
                  })()}
                  {d.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {d.topics.map((t) => (
                        <span key={t} className="text-[11.5px] font-semibold text-[#0A84FF] bg-[#eef4fc] rounded-full px-2 py-[3px]">
                          {t}. {topicName(t).it}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="space-y-1">
                    {ROUTINE.map((r, i) => {
                      const on = !!s.done[ids[i]];
                      return (
                        <label key={i} className={`flex gap-2.5 items-start rounded-[13px] px-2 py-2 min-h-[44px] cursor-pointer ${on ? "bg-[#f2faf6]" : "hover:bg-[#F7F7FA]"}`}>
                          <span className={`mt-[2px] w-[21px] h-[21px] rounded-[7px] border-2 grid place-items-center shrink-0 ${on ? "bg-[#34C759] border-[#34C759]" : "border-[#c3d9d1] bg-white"}`}>
                            {on ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
                            <input type="checkbox" className="sr-only" checked={on} onChange={(e) => update((x) => { x.done[ids[i]] = e.target.checked; })} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[10px] font-bold uppercase tracking-[0.1em] text-[#34C759] tnum">{r.time}</span>
                            <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold leading-snug text-[#1C1C1E]">{r.it}</span>
                            <span className="block text-[12px] text-[#8E8E93] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{r.bn}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {d.notes.length > 0 && (
                    <div className="mt-2 space-y-1.5">
                      {d.notes.map((nn, i) => (
                        <div key={i} className="rounded-[13px] bg-[#f4faf7] border border-[#e2f0e9] px-3 py-2">
                          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-semibold text-[#0B1220] leading-snug">{nn.it}</div>
                          <div className="text-[11.5px] text-[#8E8E93] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{nn.bn}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {d.sims.length > 0 && (
                    <div className="mt-2 text-[11.5px] text-[#8E8E93]">
                      <b className="text-[#3A3A3C]">Simulazioni:</b> {d.sims.map((id) => SIMS.find((x) => x.id === id)?.it).join(", ")}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    <Btn onClick={() => go("quiz", { topic: d.quiz.topic, n: d.quiz.n })}>Quiz {d.quiz.n} · {topicName(d.quiz.topic).it}</Btn>
                    {d.sims.length > 0 && <Btn kind="sec" onClick={() => go("sim", { id: d.sims[0] })}>Simulazione</Btn>}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
