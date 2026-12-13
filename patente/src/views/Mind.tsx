import { GROUPS, NUMERI, TOPICS, topicName } from "../data/core";
import { BOX_DAYS, dueQuestions, topicRate, useStore } from "../lib/store";
import { Bi, Btn, Card, rateColor } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Mind({ go }: { go: Go }) {
  const s = useStore();
  const groupRate = (ts: number[]) => { let c = 0, n = 0; ts.forEach((t) => { const x = s.topic[t]; if (x) { c += x.c; n += x.n; } }); return n ? c / n : null; };
  const weak = TOPICS.map((t) => ({ t, r: topicRate(s, t.id) })).filter((x) => x.r !== null && x.r! < 0.55);
  const boxes = [0, 0, 0, 0, 0]; Object.values(s.leitner).forEach((v) => boxes[v.box]++);
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 py-4 text-white">
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFD60A]" /> 33 nodi · 8 gruppi
            </div>
            <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Mappa mentale</h1>
            <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">২৫ টপিক এক নজরে · রঙ = আয়ত্ত</p>
          </div>
          <div className="relative mt-3 flex flex-wrap gap-2">
            {[["#34C759", "≥ 80%"], ["#f4b942", "55–80%"], ["#FF3B30", "< 55%"], ["#cddcd7", "nessun dato"]].map(([c, l]) => (
              <span key={l} className="flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-2 py-1 text-[10.5px] font-semibold text-[#d9f7e9]">
                <i className="w-2 h-2 rounded-full inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
        </div>
      </Card>

      <div className="flex justify-center -mt-1">
        <div className="relative px-5 py-2.5 rounded-full mesh text-white text-center shadow-[0_14px_30px_-18px_rgba(11,107,82,1)]">
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14px] font-extrabold tracking-[-0.01em]">Patente B</div>
          <div className="text-[10px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif] leading-none">লক্ষ্য ৩০/৩০</div>
        </div>
      </div>

      <div className="space-y-2.5">
        {GROUPS.map((g) => {
          const r = groupRate(g.topics);
          const cnt = g.topics.filter((t) => s.topic[t]?.n).length;
          return (
            <Card key={g.id} className="!p-0 overflow-hidden">
              <div className="flex items-center gap-3 px-3.5 py-3 border-b border-[#F2F2F7]">
                <span className="w-8 h-8 rounded-[11px] grid place-items-center shrink-0" style={{ background: (r === null ? "#F2F2F7" : rateColor(r)) + "22" }}>
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: g.topics.length ? rateColor(r) : "#0A84FF" }} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold text-[#1C1C1E] leading-tight">{g.it}</div>
                  <div className="text-[11.5px] text-[#8E8E93] leading-tight font-[Hind_Siliguri,ui-sans-serif]">{g.bn}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold tnum" style={{ color: r === null ? "#A1A1A6" : rateColor(r) }}>{r === null ? "—" : Math.round(r * 100) + "%"}</div>
                  <div className="text-[10px] text-[#A1A1A6] tnum">{cnt}/{g.topics.length || "—"}</div>
                </div>
              </div>
              {g.topics.length === 0 ? (
                <div className="overflow-hidden">
                  <table className="w-full text-[12.5px]"><tbody>
                    {NUMERI.map((n, i) => (
                      <tr key={i} className="odd:bg-[#f8fbfa] border-b border-[#F2F2F7] last:border-0">
                        <td className="pl-3.5 pr-2 py-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-bold text-[#0A84FF] whitespace-nowrap align-top tnum w-[64px]">{n.n}</td>
                        <td className="pr-3.5 py-2">
                          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-semibold text-[#1C1C1E] leading-tight">{n.it}</div>
                          <div className="text-[#8E8E93] leading-tight font-[Hind_Siliguri,ui-sans-serif]">{n.bn}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody></table>
                </div>
              ) : (
                <div className="p-2 space-y-1">
                  {g.topics.map((t) => {
                    const tr = topicRate(s, t); const tn = topicName(t); const cnt2 = s.topic[t]?.n ?? 0;
                    return (
                      <button key={t} onClick={() => go("quiz", { topic: t, n: 15 })}
                        className="press w-full flex items-center gap-2.5 text-left rounded-[12px] px-2 py-2 min-h-[46px] hover:bg-[#F7F7FA] transition-colors">
                        <span className="w-[26px] h-[26px] rounded-[9px] grid place-items-center font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold tnum shrink-0" style={{ background: tr === null ? "#f1f6f4" : "#EEF4FF", color: tr === null ? "#A1A1A6" : rateColor(tr) }}>{t}</span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-semibold text-[#1C1C1E] leading-tight">{tn.it}</span>
                          <span className="block text-[11.5px] text-[#8E8E93] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{tn.bn} · {cnt2} প্রশ্ন</span>
                        </span>
                        <span className="w-9 shrink-0">
                          <span className="block h-1.5 rounded-full bg-[#F2F2F7] overflow-hidden">
                            <span className="block h-full rounded-full" style={{ width: `${Math.round((tr ?? 0) * 100)}%`, background: rateColor(tr) }} />
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <Card>
        <Bi it="Argomenti deboli" bn="দুর্বল টপিকের তালিকা" />
        {weak.length === 0 ? <div className="text-sm text-slate-600 mt-1">Nessuno per ora. · এখন নেই।</div> : weak.map(({ t, r }) => <div key={t.id} className="text-sm py-1">🔴 {t.id}. {t.it} — {t.bn} ({Math.round(r! * 100)}%)</div>)}
      </Card>
      <Card>
        <Bi it="Scatole Leitner" bn={`লাইটনার বক্স [${BOX_DAYS.join(", ")} দিন]`} />
        <div className="grid grid-cols-5 gap-1 text-center mt-2">{boxes.map((b, i) => <div key={i} className="bg-emerald-50 rounded-lg p-2"><div className="text-xs">Box {i}</div><div className="font-bold text-lg">{b}</div><div className="text-[10px]">{BOX_DAYS[i]}g</div></div>)}</div>
        <div className="mt-2 text-sm">Da ripassare oggi · আজ পড়তে হবে: <b>{Object.keys(s.leitner).length + dueQuestions(s).length}</b></div>
        <div className="flex gap-2 mt-2"><Btn kind="blue" onClick={() => go("segnali", { due: true })}>Segnali</Btn><Btn kind="ghost" onClick={() => go("vocab", { due: true })}>Parole</Btn></div>
      </Card>
    </div>
  );
}
