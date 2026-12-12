import { PLAN, ROUTINE, TOPICS } from "../data/core";
import { VOCAB } from "../data/vocab";
import { SIMS } from "../data/sims";
import { CAR } from "../data/car";
import signsData from "../data/signs.json";
import { QUESTIONS } from "../lib/questions";
import { dayNumber, dueKeys, dueQuestions, topicRate, update, useStore } from "../lib/store";
import { Bar, Btn, Card, Label, Note, Ring, Stat, rateColor } from "../lib/ui";
import type { Go } from "../lib/nav";

const SIGNS: any[] = signsData as any[];

export default function Oggi({ go }: { go: Go }) {
  const s = useStore();
  const n = dayNumber(s); const day = PLAN[n - 1];
  const realSigns = SIGNS.filter((x) => !x.ph);
  const known = realSigns.filter((x) => s.signs[x.id]).length;
  const vocabK = VOCAB.filter((w) => s.vocab[w.id]).length;
  const answered = Object.values(s.topic).reduce((a, t) => a + t.n, 0);
  const simD = Object.keys(s.simDone).length, carD = Object.keys(s.carDone).length;
  const due = dueKeys(s); const dueQ = dueQuestions(s);
  const weak = TOPICS.map((t) => ({ t, r: topicRate(s, t.id), n: s.topic[t.id]?.n ?? 0 })).filter((x) => x.r !== null && x.r < 0.55 && x.n >= 3).sort((a, b) => a.r! - b.r!);
  const mocks = s.mock.slice(-5);
  const ready = mocks.length >= 5 && mocks.every((m) => m.errors <= 2);
  const bad = s.mock.length >= 3 && s.mock.slice(-3).every((m) => m.errors >= 7);
  const tasks = ROUTINE.map((r, i) => ({ id: `d${n}t${i + 1}`, ...r }));
  const doneCount = tasks.filter((t) => s.done[t.id]).length;
  const taskPct = tasks.length ? doneCount / tasks.length : 0;
  const goal = QUESTIONS.length;

  return (
    <div className="space-y-3.5">
      {/* ---------- HERO ---------- */}
      <div className="relative mesh grain overflow-hidden rounded-[26px] p-5 text-white hero-glow">
        <div className="relative flex items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b7e64a]" /> Giorno {n} di 16
            </div>
            <h1 className="mt-2.5 font-[Outfit,ui-sans-serif] text-[26px] leading-[1.15] font-extrabold tracking-[-0.025em]">
              {day.it}
            </h1>
            <p className="mt-1 text-[13px] leading-[1.5] text-[#c7e6d8] font-[Hind_Siliguri,ui-sans-serif]">{day.bn}</p>
          </div>
          <Ring v={taskPct} size={78} stroke={8} color="#b7e64a">
            <div className="text-center">
              <div className="font-[Outfit,ui-sans-serif] text-[19px] font-extrabold leading-none tnum">{doneCount}</div>
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#a9d6c2]">/ {tasks.length}</div>
            </div>
          </Ring>
        </div>
        <div className="relative mt-4 grid grid-cols-3 gap-2">
          {[
            { v: answered, l: "Risposte", b: "উত্তর" },
            { v: `${Math.round((known / Math.max(1, realSigns.length)) * 100)}%`, l: "Segnali", b: "সাইন" },
            { v: s.mock.length, l: "Simulazioni", b: "মক" },
          ].map((x) => (
            <div key={x.l} className="rounded-[15px] bg-white/10 border border-white/12 px-3 py-2.5">
              <div className="font-[Outfit,ui-sans-serif] text-[19px] font-bold leading-none tnum text-white">{x.v}</div>
              <div className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#a9d6c2]">{x.l}</div>
              <div className="text-[10.5px] text-[#8fc4ad] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.b}</div>
            </div>
          ))}
        </div>
        <div className="relative mt-3 flex gap-2">
          <Btn kind="lime" full onClick={() => go("quiz", { topic: day.quiz.topic, n: day.quiz.n })}>
            Inizia il quiz · শুরু করো
          </Btn>
          <Btn kind="sec" className="!bg-white/10 !text-white !border-white/25 hover:!bg-white/20 shrink-0" onClick={() => go("quiz", { mock: true })}>
            Simulazione
          </Btn>
        </div>
      </div>

      {/* ---------- OGGI: cosa fare ---------- */}
      <Card>
        <Label
          it="Programma di oggi"
          bn={`আজকের কাজ · ${doneCount}/${tasks.length} সম্পন্ন`}
          right={<span className="font-[Outfit,ui-sans-serif] text-[12px] font-bold tnum text-[#0b6b52]">{Math.round(taskPct * 100)}%</span>}
        />
        <div className="space-y-1">
          {tasks.map((t) => {
            const on = !!s.done[t.id];
            return (
              <label key={t.id} className={`flex gap-3 items-start rounded-[14px] px-2 py-2.5 min-h-[48px] cursor-pointer transition-colors ${on ? "bg-[#f2faf6]" : "hover:bg-[#f7fbf9]"}`}>
                <span className={`mt-[1px] w-[22px] h-[22px] rounded-[7px] border-2 grid place-items-center shrink-0 transition-colors ${on ? "bg-[#12a37c] border-[#12a37c]" : "border-[#c3d9d1] bg-white"}`}>
                  {on ? (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  ) : null}
                  <input type="checkbox" className="sr-only" checked={on} onChange={(e) => update((x) => { x.done[t.id] = e.target.checked; })} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-[Outfit,ui-sans-serif] text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#12a37c] tnum">{t.time}</span>
                    <span className={`font-[Outfit,ui-sans-serif] text-[14px] font-semibold leading-snug ${on ? "text-[#8ba3ad] line-through decoration-[#c3d9d1]" : "text-[#0b1a24]"}`}>{t.it}</span>
                  </span>
                  <span className="block text-[12.5px] text-[#6b7f8d] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{t.bn}</span>
                </span>
              </label>
            );
          })}
        </div>
        <div className="mt-3 space-y-2">
          {day.notes.map((nn, i) => (
            <div key={i} className="rounded-[14px] bg-[#f4faf7] border border-[#e2f0e9] px-3 py-2.5">
              <div className="font-[Outfit,ui-sans-serif] text-[13px] font-semibold text-[#0b2a1f] leading-snug">{nn.it}</div>
              <div className="text-[12px] text-[#6b7f8d] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{nn.bn}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* ---------- RIPASSO (Leitner) ---------- */}
      <Card className="!p-0 overflow-hidden">
        <div className="p-4">
          <Label it="Ripasso di oggi" bn="আজ যা পড়তে হবে · Leitner" />
          <div className="flex items-center gap-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-[Outfit,ui-sans-serif] text-[40px] font-extrabold leading-none tnum text-[#2f6dbd]">{due.length}</span>
              <span className="text-[12px] font-semibold text-[#6b7f8d] uppercase tracking-[0.08em]">carte</span>
            </div>
            <div className="flex-1 grid grid-cols-5 gap-1" aria-hidden>
              {[0, 1, 3, 7, 16].map((d) => (
                <div key={d} className="text-center">
                  <div className="h-1.5 rounded-full bg-[#e8f0fa]" />
                  <div className="mt-1 font-[Outfit,ui-sans-serif] text-[10px] font-bold text-[#8ba3ad] tnum">{d}g</div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-2 text-[12.5px] leading-[1.55] text-[#6b7f8d]">
            Box 0, 1, 3, 7, 16 giorni. Risposta giusta → box +1, sbagliata → box 1.
            <span className="block font-[Hind_Siliguri,ui-sans-serif]">ঠিক হলে বক্স এক ধাপ এগোয়, ভুল হলে আবার শুরু।</span>
          </p>
        </div>
        <div className="grid grid-cols-3 border-t border-[#eef5f2] divide-x divide-[#eef5f2]">
          {[
            { l: "Domande", b: "প্রশ্ন", c: dueQ.length, k: "blue" as const, a: () => go("quiz", { smart: true, n: 20 }) },
            { l: "Segnali", b: "সাইন", c: realSigns.length - known, k: "ghost" as const, a: () => go("segnali", { due: true }) },
            { l: "Parole", b: "শব্দ", c: VOCAB.length - vocabK, k: "ghost" as const, a: () => go("vocab", { due: true }) },
          ].map((x) => (
            <button key={x.l} onClick={x.a} className="press py-3 flex flex-col items-center gap-0.5 hover:bg-[#f8fcfa]">
              <span className="font-[Outfit,ui-sans-serif] text-[17px] font-bold tnum text-[#0b1a24]">{x.c}</span>
              <span className="text-[11.5px] font-semibold text-[#0b6b52]">{x.l}</span>
              <span className="text-[10.5px] text-[#8ba3ad] font-[Hind_Siliguri,ui-sans-serif] leading-none">{x.b}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* ---------- PROGRESSI ---------- */}
      <Card>
        <Label it="Progressi" bn="অগ্রগতি · সব মিলিয়ে" right={<span className="text-[11px] font-semibold text-[#8ba3ad] tnum">{answered}/{goal}</span>} />
        <div className="grid grid-cols-2 gap-2.5">
          <Stat value={`${Math.round((answered / Math.max(1, goal)) * 100)}%`} label="Domande" bn="প্রশ্নের আওতা" />
          <Stat value={`${known}/${realSigns.length}`} label="Segnali" bn="চেনা সাইন" tone="sky" />
          <Stat value={`${vocabK}/${VOCAB.length}`} label="Parole" bn="শেখা শব্দ" tone="gold" />
          <Stat value={`${carD}/${CAR.length}`} label="Auto 3D" bn="গাড়ির অংশ" tone="ink" />
        </div>
        <div className="mt-3 space-y-2.5">
          {[
            ["Segnali conosciuti · চেনা সাইন", known, realSigns.length, undefined],
            ["Parole imparate · শেখা শব্দ", vocabK, VOCAB.length, "#f4b942"],
            ["Simulazioni viste · সিমুলেশন", simD, SIMS.length, "#2f6dbd"],
            ["Parti dell'auto · গাড়ির অংশ", carD, CAR.length, "#0b1a24"],
          ].map(([l, a, b, c]: any) => (
            <div key={l}>
              <div className="flex justify-between items-baseline text-[12.5px] mb-1">
                <span className="text-[#24384a] font-medium">{l}</span>
                <b className="font-[Outfit,ui-sans-serif] tnum text-[#0b1a24]">{a}/{b}</b>
              </div>
              <Bar v={Math.min(1, a / b)} color={c ? `linear-gradient(90deg,${c}99,${c})` : undefined} />
            </div>
          ))}
        </div>
      </Card>

      {/* ---------- PUNTI DEBOLI ---------- */}
      <Card>
        <Label it="Punti deboli" bn="দুর্বল জায়গা · আগে এগুলো ঠিক করো" />
        {weak.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-[#cfe3db] px-4 py-6 text-center">
            <div className="text-[26px]">🎯</div>
            <div className="mt-1 font-[Outfit,ui-sans-serif] text-[14px] font-semibold text-[#24384a]">Ancora nessun tema rosso</div>
            <div className="text-[12.5px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">এখনো লাল টপিক নেই — কয়েকটা কুইজ দাও</div>
          </div>
        ) : (
          <div className="space-y-1.5">
            {weak.slice(0, 6).map(({ t, r }) => (
              <div key={t.id} className="flex items-center gap-3 rounded-[14px] bg-[#fdf4f4] border border-[#f7e0e1] px-3 py-2.5">
                <div className="relative w-[34px] h-[34px] shrink-0">
                  <Ring v={r!} size={34} stroke={4} color={rateColor(r)} track="#e8eeec" />
                  <span className="absolute inset-0 grid place-items-center font-[Outfit,ui-sans-serif] text-[9.5px] font-bold text-[#0b1a24] tnum">{Math.round(r! * 100)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-[Outfit,ui-sans-serif] text-[13.5px] font-semibold text-[#0b1a24] leading-tight">
                    <span className="text-[#8ba3ad] tnum">{t.id}.</span> {t.it}
                  </div>
                  <div className="text-[12px] text-[#6b7f8d] leading-tight font-[Hind_Siliguri,ui-sans-serif]">{t.bn}</div>
                </div>
                <Btn kind="ghost" className="!min-h-[38px] !px-3 !text-[12.5px]" onClick={() => go("quiz", { topic: t.id, n: 15 })}>Ripassa</Btn>
              </div>
            ))}
          </div>
        )}
        {s.wrong.length > 0 && (
          <Btn kind="red" full className="mt-3" onClick={() => go("quiz", { drill: true })}>
            Ripasso errori · {s.wrong.length} ভুল
          </Btn>
        )}
      </Card>

      {/* ---------- PRONTEZZA ---------- */}
      <Card>
        <Label it="Sei pronto?" bn="প্রস্তুত তো? · শেষ ৫টি মক" />
        <div className="flex items-center gap-2 flex-wrap">
          {mocks.map((m, i) => (
            <span
              key={i}
              className="px-3 py-2 rounded-[12px] font-[Outfit,ui-sans-serif] text-[14px] font-bold text-white tnum shrink-0"
              style={{ background: m.errors <= 2 ? "#12a37c" : m.errors <= 3 ? "#f4b942" : "#e0454f" }}
              title={`${m.score}/30 · ${m.date}`}
            >
              {m.errors}
            </span>
          ))}
          {mocks.length === 0 && <span className="text-[13px] text-[#6b7f8d]">Nessuna simulazione · এখনো কোনো মক দেওয়া হয়নি</span>}
        </div>
        <p className="mt-2 text-[12.5px] leading-[1.55] text-[#6b7f8d]">
          Pronto = 5 simulazioni di fila con ≤ 2 errori.
          <span className="block font-[Hind_Siliguri,ui-sans-serif]">টানা ৫টি মকে ২ বা তার কম ভুল = প্রস্তুত।</span>
        </p>
        {ready && (
          <div className="mt-2 rounded-[14px] bg-[#e9f9f1] border border-[#bfe9d5] px-3 py-2.5">
            <div className="font-[Outfit,ui-sans-serif] text-[13.5px] font-bold text-[#0b6b52]">Ottimo: 5 su 5 con ≤ 2 errori</div>
            <div className="text-[12px] text-[#3a6b58] font-[Hind_Siliguri,ui-sans-serif]">চমৎকার — প্রস্তুতির শর্ত পূরণ হয়েছে।</div>
          </div>
        )}
        {bad && (
          <div className="mt-2 rounded-[14px] bg-[#fdeeee] border border-[#f6d3d5] px-3 py-2.5">
            <div className="font-[Outfit,ui-sans-serif] text-[13.5px] font-bold text-[#c0353f]">Consiglio onesto: rimanda l'esame</div>
            <div className="text-[12px] text-[#8d4a4f] font-[Hind_Siliguri,ui-sans-serif]">টানা ৭+ ভুল হলে পরীক্ষা পেছাও, আরও পড়ো।</div>
          </div>
        )}
      </Card>

      {/* ---------- ACCESSI RAPIDI ---------- */}
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { i: "🎓", it: "Lezioni", bn: "মাস্ট্রো পিৎজা", v: "lezioni" as const },
          { i: "🚸", it: "Segnali", bn: "সব সাইন", v: "segnali" as const },
          { i: "🎬", it: "Simulazione", bn: "৩ডি সিমুলেশন", v: "sim" as const },
          { i: "🚗", it: "Il veicolo", bn: "গাড়ির যন্ত্রাংশ", v: "car" as const },
          { i: "🧠", it: "Mappa", bn: "মাইন্ড ম্যাপ", v: "mind" as const },
        ].map((x) => (
          <button
            key={x.v}
            onClick={() => go(x.v)}
            className="press bg-white rounded-[18px] border border-[#dcebe7] card-elev p-3.5 text-left hover:border-[#bfe0d5]"
          >
            <div className="text-[22px] leading-none">{x.i}</div>
            <div className="mt-2 font-[Outfit,ui-sans-serif] text-[14px] font-semibold text-[#0b1a24] leading-tight">{x.it}</div>
            <div className="text-[12px] text-[#6b7f8d] leading-tight font-[Hind_Siliguri,ui-sans-serif]">{x.bn}</div>
          </button>
        ))}
      </div>

      <Note>
        Banca dati: {QUESTIONS.length} domande scritte per questa app (non è l'elenco ufficiale ministeriale). Quiz ufficiale: ilportaledellautomobilista.it
        <span className="block font-[Hind_Siliguri,ui-sans-serif]">প্রশ্নগুলো এই অ্যাপের জন্য লেখা — সরকারি তালিকা নয়।</span>
      </Note>
    </div>
  );
}
