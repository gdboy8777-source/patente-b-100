import { useState } from "react";
import { PLAN, ROUTINE, topicName } from "../data/core";
import { SIMS } from "../data/sims";
import { dayNumber, update, useStore } from "../lib/store";
import { Bi, Btn, Card } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Piano({ go }: { go: Go }) {
  const s = useStore(); const today = dayNumber(s);
  const [open, setOpen] = useState<number>(today);
  return (
    <div className="space-y-3">
      <Card>
        <Bi big it="Piano di 16 giorni" bn="১৬ দিনের পড়ার প্ল্যান" />
        <div className="text-sm text-slate-600 mt-1">Inizio / শুরু: <input type="date" className="border rounded px-2 min-h-[44px]" value={s.start} onChange={(e) => update((x) => { x.start = e.target.value; })} /></div>
      </Card>
      {PLAN.map((d) => {
        const ids = ROUTINE.map((_, i) => `d${d.n}t${i + 1}`); const dn = ids.filter((i) => s.done[i]).length;
        return (
          <Card key={d.n} className={d.n === today ? "ring-2 ring-[#0e7a4e]" : ""}>
            <button className="w-full text-left min-h-[44px]" onClick={() => setOpen(open === d.n ? 0 : d.n)}>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#0e7a4e] text-white font-bold flex items-center justify-center shrink-0">{d.n}</div>
                <div className="flex-1"><Bi it={d.it} bn={d.bn} /></div>
                <div className="text-sm font-bold text-emerald-800">{dn}/{ids.length}</div>
              </div>
            </button>
            {open === d.n && (
              <div className="mt-3 space-y-2">
                {d.topics.length > 0 && <div className="text-sm">Topic: {d.topics.map((t) => `${t}. ${topicName(t).it}`).join(" · ")}</div>}
                {ROUTINE.map((r, i) => (
                  <label key={i} className="flex gap-3 items-start min-h-[44px]">
                    <input type="checkbox" className="mt-1 w-6 h-6 accent-[#0e7a4e]" checked={!!s.done[ids[i]]} onChange={(e) => update((x) => { x.done[ids[i]] = e.target.checked; })} />
                    <div><div className="text-xs text-emerald-800 font-semibold">{r.time}</div><Bi it={r.it} bn={r.bn} /></div>
                  </label>
                ))}
                {d.notes.map((nn, i) => <div key={i} className="bg-emerald-50 rounded-lg p-2 text-sm"><div className="font-medium">{nn.it}</div><div className="text-slate-600">{nn.bn}</div></div>)}
                {d.sims.length > 0 && <div className="text-sm">Simulazioni: {d.sims.map((id) => SIMS.find((x) => x.id === id)?.it).join(", ")}</div>}
                <div className="flex flex-wrap gap-2">
                  <Btn onClick={() => go("quiz", { topic: d.quiz.topic, n: d.quiz.n })}>Quiz {d.quiz.n} · {topicName(d.quiz.topic).it}</Btn>
                  {d.sims.length > 0 && <Btn kind="sec" onClick={() => go("sim", { id: d.sims[0] })}>Simulazione</Btn>}
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
