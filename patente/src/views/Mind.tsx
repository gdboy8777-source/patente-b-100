import { GROUPS, NUMERI, TOPICS, topicName } from "../data/core";
import { BOX_DAYS, dueKeys, dueQuestions, topicRate, useStore } from "../lib/store";
import { Bi, Btn, Card, rateColor } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Mind({ go }: { go: Go }) {
  const s = useStore();
  const groupRate = (ts: number[]) => { let c = 0, n = 0; ts.forEach((t) => { const x = s.topic[t]; if (x) { c += x.c; n += x.n; } }); return n ? c / n : null; };
  const weak = TOPICS.map((t) => ({ t, r: topicRate(s, t.id) })).filter((x) => x.r !== null && x.r! < 0.55);
  const boxes = [0, 0, 0, 0, 0]; Object.values(s.leitner).forEach((v) => boxes[v.box]++);
  return (
    <div className="space-y-3">
      <Card>
        <Bi big it="Mappa mentale · 33 nodi" bn="মাইন্ড ম্যাপ · ৩৩ নোড (৮ গ্রুপ + ২৫ টপিক)" />
        <div className="flex gap-3 text-xs mt-2 flex-wrap">
          {[["#1f9d62", "≥ 80%"], ["#f2b400", "55–80%"], ["#d0263a", "< 55%"], ["#cbd5d1", "nessun dato · তথ্য নেই"]].map(([c, l]) => <span key={l} className="flex items-center gap-1"><i className="w-3 h-3 rounded-full inline-block" style={{ background: c }} />{l}</span>)}
        </div>
      </Card>
      <div className="flex justify-center"><div className="px-4 py-2 rounded-full bg-[#0e7a4e] text-white font-bold text-center">Patente B<div className="text-xs font-normal">লক্ষ্য ৩০/৩০</div></div></div>
      {GROUPS.map((g) => {
        const r = groupRate(g.topics);
        return (
          <Card key={g.id} className="!p-3" >
            <div className="flex items-center gap-2 mb-2"><span className="w-4 h-4 rounded-full" style={{ background: g.topics.length ? rateColor(r) : "#0b57a4" }} /><Bi it={g.it} bn={g.bn} /></div>
            {g.topics.length === 0 ? (
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-sm"><tbody>
                  {NUMERI.map((n, i) => <tr key={i} className="odd:bg-slate-50"><td className="p-2 font-bold text-[#0b57a4] whitespace-nowrap align-top">{n.n}</td><td className="p-2"><div>{n.it}</div><div className="text-slate-600">{n.bn}</div></td></tr>)}
                </tbody></table>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {g.topics.map((t) => { const tr = topicRate(s, t); const tn = topicName(t); return (
                  <button key={t} onClick={() => go("quiz", { topic: t, n: 15 })} className="flex items-center gap-2 text-left rounded-xl border border-slate-200 px-3 min-h-[48px] bg-white">
                    <span className="w-4 h-4 rounded-full shrink-0" style={{ background: rateColor(tr) }} />
                    <span className="flex-1 text-sm"><b>{t}.</b> {tn.it}<span className="block text-slate-600">{tn.bn}</span></span>
                    <span className="text-xs font-bold">{tr === null ? "—" : Math.round(tr * 100) + "%"}</span>
                  </button>); })}
              </div>
            )}
          </Card>
        );
      })}
      <Card>
        <Bi it="Argomenti deboli" bn="দুর্বল টপিকের তালিকা" />
        {weak.length === 0 ? <div className="text-sm text-slate-600 mt-1">Nessuno per ora. · এখন নেই।</div> : weak.map(({ t, r }) => <div key={t.id} className="text-sm py-1">🔴 {t.id}. {t.it} — {t.bn} ({Math.round(r! * 100)}%)</div>)}
      </Card>
      <Card>
        <Bi it="Scatole Leitner" bn={`লাইটনার বক্স [${BOX_DAYS.join(", ")} দিন]`} />
        <div className="grid grid-cols-5 gap-1 text-center mt-2">{boxes.map((b, i) => <div key={i} className="bg-emerald-50 rounded-lg p-2"><div className="text-xs">Box {i}</div><div className="font-bold text-lg">{b}</div><div className="text-[10px]">{BOX_DAYS[i]}g</div></div>)}</div>
        <div className="mt-2 text-sm">Da ripassare oggi · আজ পড়তে হবে: <b>{dueKeys(s).length + dueQuestions(s).length}</b></div>
        <div className="flex gap-2 mt-2"><Btn kind="blue" onClick={() => go("segnali", { due: true })}>Segnali</Btn><Btn kind="ghost" onClick={() => go("vocab", { due: true })}>Parole</Btn></div>
      </Card>
    </div>
  );
}
