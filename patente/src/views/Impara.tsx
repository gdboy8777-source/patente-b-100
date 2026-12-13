import { useState } from "react";
import { LESSONS } from "../data/lessons";
import { MAESTRO } from "../data/voiceMaestro";
import { speak } from "../lib/sfx";
import { player } from "../lib/player";
import { official, figSrc, OFFICIAL_META } from "../lib/official";
import { shuffle } from "../lib/bank";
import { lessonDone, update, useStore } from "../lib/store";
import { WORDS, TOPIC_BN } from "../data/words";
import { TOPICS, topicName } from "../data/core";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { Btn, Card, Label, Note } from "../lib/ui";
import type { Go } from "../lib/nav";

/** Piccola verifica di comprensione: 3 affermazioni ufficiali del tema del giorno. */
function Check({ topic, onDone }: { topic: number[]; onDone: (ok: number, n: number) => void }) {
  const [qs] = useState(() => shuffle(official().filter((q) => topic.includes(q.t))).slice(0, 3));
  const [ans, setAns] = useState<(boolean | null)[]>(() => qs.map(() => null));
  const [sub, setSub] = useState(false);
  const ok = qs.filter((q, k) => ans[k] === q.a).length;
  return (
    <div className="space-y-2">
      {qs.map((q, k) => (
        <div key={q.id} className="rounded-[14px] border border-[#E5E5EA] p-2.5">
          {q.f >= 0 && <img src={figSrc(q.f)} alt="figura ufficiale" className="h-16 mx-auto object-contain mb-1.5" />}
          <div className="text-[13px] leading-[1.4] text-[#1C1C1E]">{q.q}</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[true, false].map((v) => {
              const sel = ans[k] === v;
              const show = sub;
              const good = q.a === v;
              return (
                <button key={String(v)} onClick={() => { if (sub) return; const a = ans.slice(); a[k] = v; setAns(a); }}
                  className={`press min-h-[40px] rounded-[11px] border text-[12.5px] font-bold ${show ? (good ? "bg-[#34C759] text-white border-[#34C759]" : sel ? "bg-[#FF3B30] text-white border-[#FF3B30]" : "bg-white text-[#C7C7CC] border-[#E5E5EA]") : sel ? "bg-[#0A84FF] text-white border-[#0A84FF]" : "bg-white border-[#E5E5EA] text-[#3A3A3C]"}`}>
                  {v ? "VERO" : "FALSO"}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!sub
        ? <Btn full disabled={ans.some((a) => a === null)} onClick={() => { setSub(true); onDone(ok, qs.length); sfx(ok === qs.length ? "sfx_correct" : "sfx_notify"); }}>Controlla · চেক করো</Btn>
        : <div className="rounded-[12px] bg-[#F2F7FF] border border-[#E8EFFA] p-2.5 text-[13px] font-[Hind_Siliguri,ui-sans-serif] text-[#3A3A3C]">
            {ok === qs.length ? "সব ঠিক! পাঠটা বুঝেছ।" : `${qs.length}টির মধ্যে ${ok}টি ঠিক। ভুলগুলো আবার পড়ো, তারপর পরের ধাপে যাও।`}
          </div>}
    </div>
  );
}

export default function Impara({ go }: { go: Go }) {
  const s = useStore();
  const [open, setOpen] = useState<number>(() => {
    const p = Number(nav.params.n);
    if (p) return p;
    const next = LESSONS.find((l) => !lessonDone(s, l.n));
    return next ? next.n : 1;
  });
  const L = LESSONS.find((l) => l.n === open)!;
  const done = LESSONS.filter((l) => lessonDone(s, l.n)).length;

  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="bg-[#F2F2F7] border-b border-black/[.06] px-4 pt-3.5 pb-3">
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F2F7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#8E8E93]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFD60A]" /> {done}/16 lezioni · পাঠ
            </div>
            <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">শেখা · পাঠ</h1>
            <p className="text-[12px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">প্রতিটি পাঠ একই ধাঁচে: শব্দ → ব্যাখ্যা → ছবি → করণীয় → ফাঁদ → পরীক্ষা</p>
          </div>
        </div>
        <div className="p-3">
          <div className="flex flex-wrap gap-1.5">
            {LESSONS.map((l) => {
              const d = lessonDone(s, l.n);
              return (
                <button key={l.n} onClick={() => setOpen(l.n)}
                  className={`press w-[38px] h-[38px] rounded-[11px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold tnum border ${open === l.n ? "bg-[#0A84FF] text-white border-[#0A84FF]" : d ? "bg-[#EEF4FF] text-[#0A84FF] border-[#D6E7FF]" : "bg-white text-[#A1A1A6] border-[#E5E5EA]"}`}>
                  {d ? "✓" : l.n}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      <Card className="!p-5">
        <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A1A1A6]">Lezione {L.n} · পাঠ {L.n}</div>
        <h2 className="mt-1 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1C1C1E]">{L.it}</h2>
        <div className="font-[Hind_Siliguri,ui-sans-serif] text-[15px] text-[#0A84FF] font-semibold">{L.bn}</div>
        <div className="mt-2 text-[13px] leading-[1.6] text-[#48484A] font-[Hind_Siliguri,ui-sans-serif]">
          <b className="text-[#1C1C1E]">এই পাঠ শেষে:</b> {L.goal}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {L.topics.slice(0, 8).map((t) => (
            <button key={t} onClick={() => go("gov", { topic: t, n: 15 })} className="press text-[11px] font-semibold text-[#0A84FF] bg-[#EEF4FF] border border-[#E5E5EA] rounded-full px-2 py-1">
              {t}. {TOPIC_BN[t]?.title ?? topicName(t).bn}
            </button>
          ))}
        </div>
      </Card>

      {(() => {
        const cap = MAESTRO.find((c) => c.id === L.audio);
        if (!cap) return null;
        return (
          <Card className="!p-3 ring-1 ring-[#34C759]/25 bg-[#f6fcf9]">
            <div className="flex items-start gap-2.5">
              <button aria-label="Ascolta il maestro"
                onClick={() => player.play(cap.src, cap.bn, cap.it, "capitolo")}
                className="press w-11 h-11 shrink-0 rounded-full bg-[#0A84FF] text-white grid place-items-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#34C759]">মাস্টার · audio</span>
                  <span className="ml-auto text-[10px] text-[#A1A1A6] tnum">{cap.dur}</span>
                </div>
                <div className="text-[12.5px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#1C1C1E] leading-snug">{cap.bn}</div>
                <div className="text-[11px] text-[#8E8E93] leading-snug">{cap.it}</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {cap.words.slice(0, 4).map((w) => (
                    <button key={w} onClick={() => speak(w, "it-IT")} className="press text-[10.5px] rounded-full bg-white border border-[#dcece6] text-[#0A84FF] px-1.5 py-[1px]">🔊 {w}</button>
                  ))}
                  <button onClick={() => go("maestro")} className="press ml-auto text-[10.5px] font-bold text-[#0A84FF] underline underline-offset-2">সব অধ্যায়</button>
                </div>
              </div>
            </div>
          </Card>
        );
      })()}

      <Card>
        <Label it="1 · Parole nuove" bn="১ · নতুন ইতালিয়ান শব্দ" />
        <div className="space-y-1">
          {L.words.map((w) => (
            <div key={w} className="flex items-baseline gap-2 rounded-[10px] bg-[#F7F7FA] px-2.5 py-1.5">
              <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold text-[#1C1C1E]">{w}</span>
              <span className="text-[12.5px] text-[#48484A] font-[Hind_Siliguri,ui-sans-serif] ml-auto text-right">{WORDS[w] ?? "—"}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <Label it="2 · Spiegazione da zero" bn="২ · শূন্য থেকে ব্যাখ্যা" />
        <ol className="space-y-2">
          {L.explain.map((x, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="w-[21px] h-[21px] rounded-full bg-[#EEF4FF] text-[#0A84FF] grid place-items-center text-[11px] font-bold shrink-0 mt-[1px] tnum">{i + 1}</span>
              <span className="text-[13.5px] leading-[1.65] text-[#3A3A3C] font-[Hind_Siliguri,ui-sans-serif]">{x}</span>
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <Label it="Esempio visivo · figure ufficiali" bn="সরকারি ছবি দিয়ে উদাহরণ" />
        <div className="grid grid-cols-3 gap-2">
          {official().filter((q) => L.topics.includes(q.t) && q.f >= 0).slice(0, 3).map((q) => (
            <div key={q.id} className="rounded-[12px] bg-[#F7F7FA] border border-[#F2F2F7] p-1.5">
              <div className="h-[74px] grid place-items-center"><img src={figSrc(q.f)} alt="figura ufficiale" className="max-h-full object-contain" /></div>
              <div className="mt-1 text-[10.5px] leading-[1.3] text-[#8E8E93] line-clamp-3">{q.q}</div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 text-[11px] text-[#A1A1A6]">Immagini dal listato ministeriale, non disegnate dall'app · সরকারি ছবি</div>
      </Card>

      <Card className="!bg-[#F2F7FF] !border-[#DCE8F7]">
        <Label it="3 · Cosa deve fare il conducente" bn="৩ · চালক কী করবে" />
        <ul className="space-y-1.5">
          {L.doThis.map((x, i) => (
            <li key={i} className="flex gap-2 text-[13.5px] leading-[1.6] text-[#1C1C1E] font-[Hind_Siliguri,ui-sans-serif]">
              <span className="text-[#34C759] font-bold shrink-0">→</span>{x}
            </li>
          ))}
        </ul>
      </Card>

      {L.exceptions.length > 0 && (
        <Card className="!bg-[#FFF8E8] !border-[#F4DFB0]">
          <Label it="4 · Eccezioni verificate" bn="৪ · ব্যতিক্রম" />
          <ul className="space-y-1.5">
            {L.exceptions.map((x, i) => (
              <li key={i} className="text-[13px] leading-[1.6] text-[#7A5E15] font-[Hind_Siliguri,ui-sans-serif]">• {x}</li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="!bg-[#fff5f6] !border-[#FFD9D6]">
        <Label it={`${L.exceptions.length ? 5 : 4} · Trappole d'esame`} bn="ফাঁদ — পরীক্ষায় এখানেই ভুল হয়" />
        <ul className="space-y-1.5">
          {L.traps.map((x, i) => (
            <li key={i} className="text-[13px] leading-[1.6] text-[#8f262e] font-[Hind_Siliguri,ui-sans-serif]">🪤 {x}</li>
          ))}
        </ul>
      </Card>

      <Card className="!bg-[#1C1C1E] !border-[#1C1C1E] text-white">
        <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFD60A]">Ricorda · মনে রাখো</div>
        <div className="mt-1.5 font-[Hind_Siliguri,ui-sans-serif] text-[15px] leading-[1.5] text-white">{L.remember}</div>
      </Card>

      <Card>
        <Label it="5 · Hai capito?" bn="৫ · বুঝেছ কি? (৩টি সরকারি প্রশ্ন)" />
        <Check key={L.n} topic={L.topics} onDone={() => {}} />
      </Card>

      <Card>
        <Label it="6 · Domande ufficiali del tema" bn="৬ · এই টপিকের সরকারি প্রশ্ন" />
        <div className="grid grid-cols-2 gap-2">
          <Btn onClick={() => go("gov", { topic: L.topics[0], n: 15 })}>15 প্রশ্ন · সরকারি</Btn>
          <Btn kind="sec" onClick={() => go("gov", { topic: L.topics[0], n: 30 })}>30 প্রশ্ন</Btn>
        </div>
        <div className="mt-2 text-[11.5px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">
          সরকারি তালিকায় মোট {OFFICIAL_META.n}টি উক্তি; এই টপিকগুলো থেকে {official().filter((q) => L.topics.includes(q.t)).length}টি।
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-2">
        <Btn kind="sec" disabled={L.n === 1} onClick={() => setOpen(L.n - 1)}>‹ আগের পাঠ</Btn>
        {lessonDone(s, L.n)
          ? <Btn kind="sec" disabled={L.n === 16} onClick={() => setOpen(L.n + 1)}>পরের পাঠ ›</Btn>
          : <Btn onClick={() => { update((st) => { st.done["lesson:" + L.n] = true; }); sfx("sfx_pass"); setOpen(Math.min(16, L.n + 1)); }}>পাঠ শেষ করলাম · Fine</Btn>}
      </div>
      <Note>
        পাঠের ব্যাখ্যা বাংলায় লেখা, কিন্তু প্রশ্ন-উত্তর সবসময় সরকারি ইতালিয়ান ভাষায় অপরিবর্তিত থাকে। · ব্যাখ্যা বাংলায়, প্রশ্ন হুবহু ইতালিয়ান।
      </Note>
      <div className="hidden">{TOPICS.length}</div>
    </div>
  );
}
