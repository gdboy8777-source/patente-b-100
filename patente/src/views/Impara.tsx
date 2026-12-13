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
import PathCard, { PathLine, UnitBanner } from "../components/PathCard";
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
        <div key={q.id} className="rounded-[14px] border border-[#E5E5E5] p-2.5">
          {q.f >= 0 && <img src={figSrc(q.f)} alt="figura ufficiale" className="h-16 mx-auto object-contain mb-1.5" />}
          <div className="text-[13px] leading-[1.4] text-[#3C3C3C]">{q.q}</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[true, false].map((v) => {
              const sel = ans[k] === v;
              const show = sub;
              const good = q.a === v;
              return (
                <button key={String(v)} onClick={() => { if (sub) return; const a = ans.slice(); a[k] = v; setAns(a); }}
                  className={`press min-h-[40px] rounded-[11px] border text-[12.5px] font-bold ${show ? (good ? "bg-[#58CC02] text-white border-[#58CC02]" : sel ? "bg-[#FF4B4B] text-white border-[#FF4B4B]" : "bg-white text-[#D4D4D4] border-[#E5E5E5]") : sel ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white border-[#E5E5E5] text-[#4B4B4B]"}`}>
                  {v ? "VERO" : "FALSO"}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!sub
        ? <Btn full disabled={ans.some((a) => a === null)} onClick={() => { setSub(true); onDone(ok, qs.length); sfx(ok === qs.length ? "sfx_correct" : "sfx_notify"); }}>Controlla · চেক করো</Btn>
        : <div className="rounded-[12px] bg-[#f2f7ff] border border-[#EEF9E4] p-2.5 text-[13px] font-[Hind_Siliguri,ui-sans-serif] text-[#4B4B4B]">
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
        <div className="bg-[#F7F7F7] border-b border-black/[.06] px-4 pt-3.5 pb-3">
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#AFAFAF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> {done}/16 lezioni · পাঠ
            </div>
            <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">শেখা · পাঠ</h1>
            <p className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">প্রতিটি পাঠ একই ধাঁচে: শব্দ → ব্যাখ্যা → ছবি → করণীয় → ফাঁদ → পরীক্ষা</p>
          </div>
        </div>
        <div className="p-3">
          <UnitBanner it={`Unità · percorso ${done}/16`} bn="১৬ দিনের পাঠ" tone="purple" cta="আজ" onClick={() => go("oggi")} />
          <div className="mt-3 flex flex-col items-center">
            {LESSONS.map((l, k) => (
              <div key={l.n} className="w-full flex flex-col items-center">
                {k > 0 && <PathLine />}
                <PathCard state={open === l.n ? "current" : lessonDone(s, l.n) ? "done" : "todo"}
                  label={l.it} bn={l.bn}
                  offset={[0, 34, 52, 34, 0, -34, -52, -34][k % 8]}
                  onClick={() => setOpen(l.n)} />
              </div>
            ))}
          </div>
          <button onClick={() => go("lezione", { topics: L.topics, title: `Lezione ${L.n}` })}
            className="press mt-2 w-full min-h-[48px] rounded-2xl bg-[#58CC02] text-white text-[15px] font-extrabold uppercase tracking-[0.04em] border-b-[4px] border-[#46A302] active:border-b-0 active:mt-3">
            Lezione 
          </button>
        </div>
      </Card>

      <Card className="!p-5">
        <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B8B8B8]">Lezione {L.n} · পাঠ {L.n}</div>
        <h2 className="mt-1 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#3C3C3C]">{L.it}</h2>
        <div className="font-[Hind_Siliguri,ui-sans-serif] text-[15px] text-[#58CC02] font-semibold">{L.bn}</div>
        <div className="mt-2 text-[13px] leading-[1.6] text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif]">
          <b className="text-[#3C3C3C]">এই পাঠ শেষে:</b> {L.goal}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {L.topics.slice(0, 8).map((t) => (
            <button key={t} onClick={() => go("gov", { topic: t, n: 15 })} className="press text-[11px] font-semibold text-[#58CC02] bg-[#eef4ff] border border-[#E5E5E5] rounded-full px-2 py-1">
              {t}. {TOPIC_BN[t]?.title ?? topicName(t).bn}
            </button>
          ))}
        </div>
      </Card>

      {(() => {
        const cap = MAESTRO.find((c) => c.id === L.audio);
        if (!cap) return null;
        return (
          <Card className="!p-3 ring-1 ring-[#58CC02]/25 bg-[#f6fcf9]">
            <div className="flex items-start gap-2.5">
              <button aria-label="Ascolta il maestro"
                onClick={() => player.play(cap.src, cap.bn, cap.it, "capitolo")}
                className="press w-11 h-11 shrink-0 rounded-full bg-[#58CC02] text-white grid place-items-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#58CC02]">মাস্টার · audio</span>
                  <span className="ml-auto text-[10px] text-[#B8B8B8] tnum">{cap.dur}</span>
                </div>
                <div className="text-[12.5px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#3C3C3C] leading-snug">{cap.bn}</div>
                <div className="text-[11px] text-[#AFAFAF] leading-snug">{cap.it}</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {cap.words.slice(0, 4).map((w) => (
                    <button key={w} onClick={() => speak(w, "it-IT")} className="press text-[10.5px] rounded-full bg-white border border-[#dcece6] text-[#58CC02] px-1.5 py-[1px]">🔊 {w}</button>
                  ))}
                  <button onClick={() => go("maestro")} className="press ml-auto text-[10.5px] font-bold text-[#58CC02] underline underline-offset-2">সব অধ্যায়</button>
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
            <div key={w} className="flex items-baseline gap-2 rounded-[10px] bg-[#FAFAFA] px-2.5 py-1.5">
              <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold text-[#3C3C3C]">{w}</span>
              <span className="text-[12.5px] text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif] ml-auto text-right">{WORDS[w] ?? "—"}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <Label it="2 · Spiegazione da zero" bn="২ · শূন্য থেকে ব্যাখ্যা" />
        <ol className="space-y-2">
          {L.explain.map((x, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="w-[21px] h-[21px] rounded-full bg-[#eef4ff] text-[#58CC02] grid place-items-center text-[11px] font-bold shrink-0 mt-[1px] tnum">{i + 1}</span>
              <span className="text-[13.5px] leading-[1.65] text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif]">{x}</span>
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <Label it="Esempio visivo · figure ufficiali" bn="সরকারি ছবি দিয়ে উদাহরণ" />
        <div className="grid grid-cols-3 gap-2">
          {official().filter((q) => L.topics.includes(q.t) && q.f >= 0).slice(0, 3).map((q) => (
            <div key={q.id} className="rounded-[12px] bg-[#FAFAFA] border border-[#F7F7F7] p-1.5">
              <div className="h-[74px] grid place-items-center"><img src={figSrc(q.f)} alt="figura ufficiale" className="max-h-full object-contain" /></div>
              <div className="mt-1 text-[10.5px] leading-[1.3] text-[#AFAFAF] line-clamp-3">{q.q}</div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 text-[11px] text-[#B8B8B8]">Immagini dal listato ministeriale, non disegnate dall'app · সরকারি ছবি</div>
      </Card>

      <Card className="!bg-[#f2f7ff] !border-[#E3F6D2]">
        <Label it="3 · Cosa deve fare il conducente" bn="৩ · চালক কী করবে" />
        <ul className="space-y-1.5">
          {L.doThis.map((x, i) => (
            <li key={i} className="flex gap-2 text-[13.5px] leading-[1.6] text-[#3C3C3C] font-[Hind_Siliguri,ui-sans-serif]">
              <span className="text-[#58CC02] font-bold shrink-0">→</span>{x}
            </li>
          ))}
        </ul>
      </Card>

      {L.exceptions.length > 0 && (
        <Card className="!bg-[#FFF8E1] !border-[#FFE9A8]">
          <Label it="4 · Eccezioni verificate" bn="৪ · ব্যতিক্রম" />
          <ul className="space-y-1.5">
            {L.exceptions.map((x, i) => (
              <li key={i} className="text-[13px] leading-[1.6] text-[#7a5e15] font-[Hind_Siliguri,ui-sans-serif]">• {x}</li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="!bg-[#fff5f6] !border-[#FFDFE0]">
        <Label it={`${L.exceptions.length ? 5 : 4} · Trappole d'esame`} bn="ফাঁদ — পরীক্ষায় এখানেই ভুল হয়" />
        <ul className="space-y-1.5">
          {L.traps.map((x, i) => (
            <li key={i} className="text-[13px] leading-[1.6] text-[#8f262e] font-[Hind_Siliguri,ui-sans-serif]">🪤 {x}</li>
          ))}
        </ul>
      </Card>

      <Card className="!bg-[#3C3C3C] !border-[#3C3C3C] text-white">
        <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFC800]">Ricorda · মনে রাখো</div>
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
        <div className="mt-2 text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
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
