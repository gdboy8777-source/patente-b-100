import { PLAN, ROUTINE, TOPICS, topicName } from "../data/core";
import { VOCAB } from "../data/vocab";
import { SIMS } from "../data/sims";
import { CAR } from "../data/car";
import signsData from "../data/signs.json";
import { QUESTIONS } from "../lib/questions";
import { dayNumber, dueKeys, dueQuestions, topicRate, update, useStore } from "../lib/store";
import { Bar, Bi, Btn, Card, rateColor } from "../lib/ui";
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
  return (
    <div className="space-y-3">
      <Card className="bg-gradient-to-br from-[#0e7a4e] to-[#0b5c3b] text-white !border-0">
        <div className="text-sm opacity-90">Oggi · আজ</div>
        <div className="text-2xl font-bold">Giorno {n} / 16 · দিন {n}</div>
        <div className="mt-1 font-semibold">{day.it}</div>
        <div className="opacity-90">{day.bn}</div>
      </Card>

      <Card>
        <div className="font-bold mb-2">Programma di oggi <span className="font-normal text-slate-600">· আজকের কাজ ({doneCount}/{tasks.length})</span></div>
        <div className="space-y-2">
          {tasks.map((t) => (
            <label key={t.id} className="flex gap-3 items-start min-h-[44px] cursor-pointer">
              <input type="checkbox" className="mt-1 w-6 h-6 accent-[#0e7a4e]" checked={!!s.done[t.id]} onChange={(e) => update((x) => { x.done[t.id] = e.target.checked; })} />
              <div><div className="text-xs text-emerald-800 font-semibold">{t.time}</div><Bi it={t.it} bn={t.bn} /></div>
            </label>
          ))}
        </div>
        <div className="mt-3 space-y-2 text-sm">
          {day.notes.map((nn, i) => <div key={i} className="bg-emerald-50 rounded-lg p-2"><div className="font-medium">{nn.it}</div><div className="text-slate-600">{nn.bn}</div></div>)}
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <Btn onClick={() => go("quiz", { topic: day.quiz.topic, n: day.quiz.n })}>Quiz: {topicName(day.quiz.topic).it} · কুইজ</Btn>
          <Btn kind="sec" onClick={() => go("quiz", { mock: true })}>Simulazione 30 · মক</Btn>
        </div>
      </Card>

      <Card>
        <div className="font-bold mb-2">Progressi <span className="font-normal text-slate-600">· অগ্রগতি</span></div>
        {[
          ["Segnali conosciuti · চেনা সাইন", known, realSigns.length],
          ["Parole imparate · শেখা শব্দ", vocabK, VOCAB.length],
          ["Domande fatte · উত্তর দেওয়া প্রশ্ন", answered, QUESTIONS.length],
          ["Simulazioni viste · সিমুলেশন", simD, SIMS.length],
          ["Parti dell'auto · গাড়ির অংশ", carD, CAR.length],
        ].map(([l, a, b]: any) => (
          <div key={l} className="mb-2"><div className="flex justify-between text-sm"><span>{l}</span><b>{a}/{b}</b></div><Bar v={Math.min(1, a / b)} /></div>
        ))}
      </Card>

      <Card>
        <div className="font-bold">Da ripassare oggi <span className="font-normal text-slate-600">· আজ যা পড়তে হবে (Leitner)</span></div>
        <div className="text-3xl font-bold text-[#0b57a4] my-1">{due.length}</div>
        <div className="text-sm text-slate-600">Caselle: 0, 1, 3, 7, 16 giorni · বক্স: ০, ১, ৩, ৭, ১৬ দিন। ঠিক হলে বক্স +১, ভুল হলে বক্স ১।</div>
        <div className="flex flex-wrap gap-2 mt-2">
          <Btn kind="blue" onClick={() => go("quiz", { smart: true, n: 20 })}>Domande scadute · {dueQ.length} <span className="text-[11px] font-normal">ব্যাকলগ প্রশ্ন</span></Btn>
          <Btn kind="ghost" onClick={() => go("segnali", { due: true })}>Segnali da ripassare</Btn>
          <Btn kind="ghost" onClick={() => go("vocab", { due: true })}>Parole da ripassare</Btn>
        </div>
      </Card>

      <Card>
        <div className="font-bold mb-2">Punti deboli <span className="font-normal text-slate-600">· দুর্বল জায়গা</span></div>
        {weak.length === 0 ? <div className="text-sm text-slate-600">Ancora nessun tema rosso. Fai un po' di quiz. · এখনো লাল টপিক নেই। কিছু কুইজ দাও।</div> :
          weak.slice(0, 6).map(({ t, r }) => (
            <div key={t.id} className="flex items-center gap-2 py-1.5">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: rateColor(r) }} />
              <div className="flex-1 text-sm"><b>{t.id}.</b> {t.it}<div className="text-slate-600">{t.bn} · {Math.round(r! * 100)}%</div></div>
              <Btn kind="ghost" className="!min-h-[44px]" onClick={() => go("quiz", { topic: t.id, n: 15 })}>Ripassa</Btn>
            </div>
          ))}
        {s.wrong.length > 0 && <Btn kind="red" className="mt-2" onClick={() => go("quiz", { drill: true })}>Ripasso errori ({s.wrong.length}) · ভুলের ড্রিল</Btn>}
      </Card>

      <Card>
        <div className="font-bold">Sei pronto? <span className="font-normal text-slate-600">· প্রস্তুত তো?</span></div>
        <div className="text-sm mt-1">Pronto = 5 simulazioni di fila con ≤ 2 errori. · টানা ৫টি মকে ≤২ ভুল = প্রস্তুত।</div>
        <div className="flex gap-1 my-2">{mocks.map((m, i) => <span key={i} className="px-2 py-1 rounded-lg text-sm font-bold text-white" style={{ background: m.errors <= 2 ? "#1f9d62" : m.errors <= 3 ? "#f2b400" : "#d0263a" }}>{m.errors}</span>)}{mocks.length === 0 && <span className="text-sm text-slate-500">Nessuna simulazione. · এখনো কোনো মক দেওয়া হয়নি।</span>}</div>
        {ready && <div className="bg-emerald-100 text-emerald-900 rounded-lg p-2 text-sm font-semibold">Ottimo: 5 su 5 con ≤ 2 errori. · চমৎকার, প্রস্তুতির শর্ত পূরণ।</div>}
        {bad && <div className="bg-red-50 text-red-900 rounded-lg p-2 text-sm font-semibold">Onesto consiglio: 7+ errori di fila. Meglio rimandare l'esame e studiare ancora. · সৎ পরামর্শ: টানা ৭+ ভুল হলে পরীক্ষা পেছাও, আরও পড়ো।</div>}
      </Card>

      <Card>
        <div className="font-bold mb-2">Inizio rapido · দ্রুত শুরু</div>
        <div className="grid grid-cols-2 gap-2">
          <Btn onClick={() => go("segnali")}>🚸 Segnali</Btn><Btn onClick={() => go("sim")}>🎬 Simulazione</Btn>
          <Btn onClick={() => go("car")}>🚗 Il veicolo</Btn><Btn onClick={() => go("mind")}>🧠 Mappa</Btn>
        </div>
      </Card>
    </div>
  );
}
