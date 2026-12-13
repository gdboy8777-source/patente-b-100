// Corso «parole trappola»: ogni frase è un'affermazione ufficiale, mai riscritta.
import { useState } from "react";
import { TRAP_CARDS, TRAP_PAIRS, TRAP_SAME, TRAP_META } from "../data/traps";
import { official, figSrc } from "../lib/official";
import { Btn, Card, Label, Note, Back } from "../lib/ui";
import { topicName } from "../data/core";
import type { Go } from "../lib/nav";

type Tab = "parole" | "coppie" | "numeri" | "stesse" | "quiz";

export default function Trappole({ go }: { go: Go }) {
  const [tab, setTab] = useState<Tab>("parole");
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      <Back onClick={() => go("piu")}>আরও</Back>
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD60A]" /> {TRAP_META.parole} parole
          </div>
          <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Parole trappola</h1>
          <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">
            একটা ছোট শব্দে পুরো উত্তর উল্টে যায় — সেই শব্দগুলো চেনা
          </p>
        </div>
        <div className="flex gap-1.5 overflow-x-auto p-2">
          {([["parole", "শব্দ"], ["coppie", "জোড়া"], ["numeri", "সংখ্যা"], ["stesse", "একই বাক্য"], ["quiz", "অনুশীলন"]] as [Tab, string][]).map(([k, bn]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`press shrink-0 rounded-full px-3 min-h-[38px] text-[12px] font-bold border ${tab === k ? "bg-[#0A84FF] text-white border-[#0A84FF]" : "bg-white text-[#3A3A3C] border-[#E5E5EA]"}`}>{bn}</button>
          ))}
        </div>
      </Card>

      {tab === "parole" && (
        <>
          <Note>
            নিচের সংখ্যাগুলো সরকারি তালিকা থেকে গোনা: এই শব্দটা যতগুলো উক্তিতে আছে, তার কতগুলো সত্য। ·
            Dati contati sul listato ufficiale, non stimati.
          </Note>
          <div className="space-y-2">
            {TRAP_CARDS.map((c, i) => {
              const on = open === i;
              const pct = Math.round((c.stats.vero / Math.max(1, c.stats.n)) * 100);
              return (
                <Card key={c.w} className={on ? "" : "!p-3"}>
                  <button onClick={() => setOpen(on ? -1 : i)} className="press w-full text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-extrabold text-[#1C1C1E]">{c.w}</span>
                      <span className="text-[12px] text-[#0A84FF] font-[Hind_Siliguri,ui-sans-serif]">= {c.bn}</span>
                      <span className="ml-auto text-[11px] tnum text-[#A1A1A6]">{c.stats.n} dom.</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[#f1f6f4] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct < 40 ? "#FF3B30" : pct < 60 ? "#f4b942" : "#34C759" }} />
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11.5px]">
                      <span className="text-[#0A84FF] tnum font-bold">{c.stats.vero} VERO</span>
                      <span className="text-[#D70015] tnum font-bold">{c.stats.falso} FALSO</span>
                      <span className="ml-auto text-[#A1A1A6] font-[Hind_Siliguri,ui-sans-serif]">{pct}% সত্য</span>
                    </div>
                  </button>
                  {on && (
                    <div className="mt-2.5 space-y-2">
                      <div className="rounded-[12px] bg-[#FFF8E8] border border-[#F4DFB0] p-2.5 text-[12.5px] leading-[1.6] text-[#7A5E15] font-[Hind_Siliguri,ui-sans-serif]">
                        {c.tip}
                      </div>
                      {[{ l: "VERO example", ex: c.vero, ok: true }, { l: "FALSO example", ex: c.falso, ok: false }].map((b) => (
                        b.ex.length ? (
                          <div key={b.l}>
                            <div className="text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: b.ok ? "#0A84FF" : "#D70015" }}>{b.ok ? "VERO · সত্য" : "FALSO · মিথ্যা"}</div>
                            {b.ex.map((e) => (
                              <div key={e.g + e.q} className="mt-1 rounded-[10px] border border-[#F2F2F7] px-2 py-1.5">
                                {e.fig >= 0 && <img src={figSrc(e.fig)} alt="figura ufficiale" className="h-16 object-contain mb-1" />}
                                <div className="text-[12.5px] leading-[1.45] text-[#1C1C1E]">{e.q}</div>
                                <div className="mt-0.5 text-[10px] text-[#A1A1A6] tnum">#{e.g} · {topicName(e.t).it}</div>
                              </div>
                            ))}
                          </div>
                        ) : null
                      ))}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </>
      )}

      {tab === "coppie" && (
        <>
          <Note>
            এই জোড়াগুলো সরকারি তালিকাতেই আছে: প্রায় একই বাক্য, একটা শব্দ আলাদা — আর উত্তর উল্টো। ·
            Coppie reali del listato: differenza 1–3 parole.
          </Note>
          <div className="space-y-2">
            {TRAP_PAIRS.filter((p) => !p.num).map((p, i) => (
              <Card key={i} className="!p-3">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em]">
                  <span className="text-[#0A84FF]">VERO</span><span className="text-[#C7C7CC]">·</span><span className="text-[#D70015]">FALSO</span>
                  <span className="ml-auto text-[9.5px] text-[#A1A1A6] normal-case tracking-normal">top {p.t}</span>
                </div>
                <div className="mt-1.5 rounded-[9px] bg-[#F2F7FF] border border-[#DCE8F7] px-2 py-1.5 text-[12.5px] leading-[1.45] text-[#1C1C1E]">{p.v}</div>
                <div className="mt-1 rounded-[9px] bg-[#FFF1F0] border border-[#FFD9D6] px-2 py-1.5 text-[12.5px] leading-[1.45] text-[#1C1C1E]">{p.f}</div>
                <div className="mt-1.5 flex flex-wrap gap-1 items-center">
                  <span className="text-[10.5px] text-[#A1A1A6] font-[Hind_Siliguri,ui-sans-serif]">পার্থক্য:</span>
                  {p.dv.map((w, k) => <span key={"a" + k} className="text-[11px] font-bold text-[#0A84FF] bg-[#EEF4FF] rounded px-1.5 py-[1px]">{String(w)}</span>)}
                  <span className="text-[#C7C7CC]">→</span>
                  {p.df.map((w, k) => <span key={"b" + k} className="text-[11px] font-bold text-[#D70015] bg-[#FFF1F0] rounded px-1.5 py-[1px]">{String(w)}</span>)}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === "numeri" && (
        <>
          <Note>
            সংখ্যার ফাঁদ: একই বাক্য, একটা সংখ্যা বদলানো — একটা সত্য, একটা মিথ্যা। ·
            {TRAP_PAIRS.filter((p) => p.num).length} coppie numeriche reali.
          </Note>
          <div className="space-y-2">
            {TRAP_PAIRS.filter((p) => p.num).map((p, i) => (
              <Card key={i} className="!p-3">
                <div className="rounded-[9px] bg-[#F2F7FF] border border-[#DCE8F7] px-2 py-1.5">
                  <span className="text-[10px] font-bold text-[#0A84FF]">VERO</span>
                  <div className="text-[12.5px] leading-[1.45] text-[#1C1C1E]">{p.v}</div>
                </div>
                <div className="mt-1 rounded-[9px] bg-[#FFF1F0] border border-[#FFD9D6] px-2 py-1.5">
                  <span className="text-[10px] font-bold text-[#D70015]">FALSO</span>
                  <div className="text-[12.5px] leading-[1.45] text-[#1C1C1E]">{p.f}</div>
                </div>
                <div className="mt-1.5 text-[11px] font-[Hind_Siliguri,ui-sans-serif] text-[#8E8E93]">
                  সংখ্যাটাই একমাত্র পার্থক্য — তাই সংখ্যাগুলো মুখস্থ করো: <b className="text-[#0A84FF] tnum">{p.dv.join(" · ")}</b> সত্য, <b className="text-[#D70015] tnum">{p.df.join(" · ")}</b> মিথ্যা
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === "stesse" && (
        <>
          <Note>
            একই বাক্য, কিন্তু ছবি আলাদা — তাই উত্তরও আলাদা! ছবি না দেখে উত্তর দেওয়া মানে অনুমান করা। ·
            Stessa frase, figura diversa, risposta diversa: {TRAP_SAME.length} casi reali.
          </Note>
          <div className="space-y-2">
            {TRAP_SAME.map((s, i) => (
              <Card key={i} className="!p-3">
                <div className="text-[13px] leading-[1.45] text-[#1C1C1E] font-semibold">{s.q}</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-[10px] border border-[#DCE8F7] bg-[#F2F7FF] p-1.5 text-center">
                    <img src={figSrc(s.fv)} alt="figura ufficiale del quesito (VERO)" className="h-[104px] mx-auto object-contain" />
                    <div className="mt-1 text-[10.5px] font-bold text-[#0A84FF]">VERO (সত্য)</div>
                    <div className="text-[9px] text-[#A1A1A6]">figura del quesito</div>
                  </div>
                  <div className="rounded-[10px] border border-[#FFD9D6] bg-[#FFF1F0] p-1.5 text-center">
                    <img src={figSrc(s.ff)} alt="figura ufficiale del quesito (FALSO)" className="h-[104px] mx-auto object-contain" />
                    <div className="mt-1 text-[10.5px] font-bold text-[#D70015]">FALSO (মিথ্যা)</div>
                    <div className="text-[9px] text-[#A1A1A6]">figura del quesito</div>
                  </div>
                </div>
                <div className="mt-1 text-[10px] text-[#A1A1A6] tnum">#{s.gv} · #{s.gf} · {topicName(s.t).it}</div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === "quiz" && (
        <Card>
          <Label it="Allenamento trappole" bn="শুধু ফাঁদ-শব্দযুক্ত সরকারি প্রশ্ন" />
          <div className="text-[12.5px] leading-[1.6] text-[#48484A] font-[Hind_Siliguri,ui-sans-serif]">
            এই অনুশীলনে শুধু সেই প্রশ্নগুলো আসে যেগুলোতে sempre / mai / solo / nessuno / salvo / eccetto আছে — {official().filter((q) => /sempre|mai|solo|nessun|salvo|eccetto/i.test(q.q)).length}টি সরকারি প্রশ্ন থেকে।
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[10, 20, 30].map((n) => (
              <Btn key={n} onClick={() => go("gov", { traps: n })}>{n}</Btn>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
