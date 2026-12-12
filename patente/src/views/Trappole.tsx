// Corso «parole trappola»: ogni frase è un'affermazione ufficiale, mai riscritta.
import { useState } from "react";
import { TRAP_CARDS, TRAP_PAIRS, TRAP_SAME, TRAP_META } from "../data/traps";
import { official, figSrc } from "../lib/official";
import { Btn, Card, Label, Note } from "../lib/ui";
import { topicName } from "../data/core";
import type { Go } from "../lib/nav";

type Tab = "parole" | "coppie" | "numeri" | "stesse" | "quiz";

export default function Trappole({ go }: { go: Go }) {
  const [tab, setTab] = useState<Tab>("parole");
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      <Btn kind="sec" onClick={() => go("piu")}>‹ আরও</Btn>
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b7e64a]" /> {TRAP_META.parole} parole
          </div>
          <h1 className="mt-2 font-[Outfit,ui-sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Parole trappola</h1>
          <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">
            একটা ছোট শব্দে পুরো উত্তর উল্টে যায় — সেই শব্দগুলো চেনা
          </p>
        </div>
        <div className="flex gap-1.5 overflow-x-auto p-2">
          {([["parole", "শব্দ"], ["coppie", "জোড়া"], ["numeri", "সংখ্যা"], ["stesse", "একই বাক্য"], ["quiz", "অনুশীলন"]] as [Tab, string][]).map(([k, bn]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`press shrink-0 rounded-full px-3 min-h-[38px] text-[12px] font-bold border ${tab === k ? "bg-[#0b6b52] text-white border-[#0b6b52]" : "bg-white text-[#24384a] border-[#dcebe7]"}`}>{bn}</button>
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
                      <span className="font-[Outfit,ui-sans-serif] text-[15px] font-extrabold text-[#0b1a24]">{c.w}</span>
                      <span className="text-[12px] text-[#0b6b52] font-[Hind_Siliguri,ui-sans-serif]">= {c.bn}</span>
                      <span className="ml-auto text-[11px] tnum text-[#8ba3ad]">{c.stats.n} dom.</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[#f1f6f4] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct < 40 ? "#e0454f" : pct < 60 ? "#f4b942" : "#12a37c" }} />
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11.5px]">
                      <span className="text-[#0b6b52] tnum font-bold">{c.stats.vero} VERO</span>
                      <span className="text-[#c0353f] tnum font-bold">{c.stats.falso} FALSO</span>
                      <span className="ml-auto text-[#8ba3ad] font-[Hind_Siliguri,ui-sans-serif]">{pct}% সত্য</span>
                    </div>
                  </button>
                  {on && (
                    <div className="mt-2.5 space-y-2">
                      <div className="rounded-[12px] bg-[#fff9ec] border border-[#f2e0ab] p-2.5 text-[12.5px] leading-[1.6] text-[#6b5220] font-[Hind_Siliguri,ui-sans-serif]">
                        {c.tip}
                      </div>
                      {[{ l: "VERO example", ex: c.vero, ok: true }, { l: "FALSO example", ex: c.falso, ok: false }].map((b) => (
                        b.ex.length ? (
                          <div key={b.l}>
                            <div className="text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: b.ok ? "#0b6b52" : "#c0353f" }}>{b.ok ? "VERO · সত্য" : "FALSO · মিথ্যা"}</div>
                            {b.ex.map((e) => (
                              <div key={e.g + e.q} className="mt-1 rounded-[10px] border border-[#eef5f2] px-2 py-1.5">
                                {e.fig >= 0 && <img src={figSrc(e.fig)} alt="figura ufficiale" className="h-16 object-contain mb-1" />}
                                <div className="text-[12.5px] leading-[1.45] text-[#0b1a24]">{e.q}</div>
                                <div className="mt-0.5 text-[10px] text-[#8ba3ad] tnum">#{e.g} · {topicName(e.t).it}</div>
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
                  <span className="text-[#0b6b52]">VERO</span><span className="text-[#b6c8cf]">·</span><span className="text-[#c0353f]">FALSO</span>
                  <span className="ml-auto text-[9.5px] text-[#8ba3ad] normal-case tracking-normal">top {p.t}</span>
                </div>
                <div className="mt-1.5 rounded-[9px] bg-[#f4fbf8] border border-[#d5ece2] px-2 py-1.5 text-[12.5px] leading-[1.45] text-[#0b1a24]">{p.v}</div>
                <div className="mt-1 rounded-[9px] bg-[#fdf5f5] border border-[#f6d3d5] px-2 py-1.5 text-[12.5px] leading-[1.45] text-[#0b1a24]">{p.f}</div>
                <div className="mt-1.5 flex flex-wrap gap-1 items-center">
                  <span className="text-[10.5px] text-[#8ba3ad] font-[Hind_Siliguri,ui-sans-serif]">পার্থক্য:</span>
                  {p.dv.map((w, k) => <span key={"a" + k} className="text-[11px] font-bold text-[#0b6b52] bg-[#eaf7f1] rounded px-1.5 py-[1px]">{String(w)}</span>)}
                  <span className="text-[#b6c8cf]">→</span>
                  {p.df.map((w, k) => <span key={"b" + k} className="text-[11px] font-bold text-[#c0353f] bg-[#fdeeee] rounded px-1.5 py-[1px]">{String(w)}</span>)}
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
                <div className="rounded-[9px] bg-[#f4fbf8] border border-[#d5ece2] px-2 py-1.5">
                  <span className="text-[10px] font-bold text-[#0b6b52]">VERO</span>
                  <div className="text-[12.5px] leading-[1.45] text-[#0b1a24]">{p.v}</div>
                </div>
                <div className="mt-1 rounded-[9px] bg-[#fdf5f5] border border-[#f6d3d5] px-2 py-1.5">
                  <span className="text-[10px] font-bold text-[#c0353f]">FALSO</span>
                  <div className="text-[12.5px] leading-[1.45] text-[#0b1a24]">{p.f}</div>
                </div>
                <div className="mt-1.5 text-[11px] font-[Hind_Siliguri,ui-sans-serif] text-[#6b7f8d]">
                  সংখ্যাটাই একমাত্র পার্থক্য — তাই সংখ্যাগুলো মুখস্থ করো: <b className="text-[#0b6b52] tnum">{p.dv.join(" · ")}</b> সত্য, <b className="text-[#c0353f] tnum">{p.df.join(" · ")}</b> মিথ্যা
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
                <div className="text-[13px] leading-[1.45] text-[#0b1a24] font-semibold">{s.q}</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-[10px] border border-[#d5ece2] bg-[#f4fbf8] p-1.5 text-center">
                    <img src={figSrc(s.fv)} alt="figura ufficiale del quesito (VERO)" className="h-[104px] mx-auto object-contain" />
                    <div className="mt-1 text-[10.5px] font-bold text-[#0b6b52]">VERO (সত্য)</div>
                    <div className="text-[9px] text-[#8ba3ad]">figura del quesito</div>
                  </div>
                  <div className="rounded-[10px] border border-[#f6d3d5] bg-[#fdf5f5] p-1.5 text-center">
                    <img src={figSrc(s.ff)} alt="figura ufficiale del quesito (FALSO)" className="h-[104px] mx-auto object-contain" />
                    <div className="mt-1 text-[10.5px] font-bold text-[#c0353f]">FALSO (মিথ্যা)</div>
                    <div className="text-[9px] text-[#8ba3ad]">figura del quesito</div>
                  </div>
                </div>
                <div className="mt-1 text-[10px] text-[#8ba3ad] tnum">#{s.gv} · #{s.gf} · {topicName(s.t).it}</div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === "quiz" && (
        <Card>
          <Label it="Allenamento trappole" bn="শুধু ফাঁদ-শব্দযুক্ত সরকারি প্রশ্ন" />
          <div className="text-[12.5px] leading-[1.6] text-[#4a6172] font-[Hind_Siliguri,ui-sans-serif]">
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
