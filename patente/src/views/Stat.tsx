// Statistiche: tutto in una pagina (idea presa dall'app di riferimento, riscritta da zero).
import { useMemo } from "react";
import { useStore } from "../lib/store";
import { official } from "../lib/official";
import { topicName } from "../data/core";
import { TOPIC_BN } from "../data/words";
import { RULE_QUIZ } from "../data/ruleQuiz";
import { MAESTRO_RULES } from "../data/voiceMaestro";
import { Bar, Btn, Card, Label, Note, Ring, rateColor, Back } from "../lib/ui";
import type { Go } from "../lib/nav";

const dayKey = (d: Date) => d.toISOString().slice(0, 10);
const last7 = () => {
  const out: string[] = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); out.push(dayKey(d)); }
  return out;
};
const wd = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহ", "শুক্র", "শনি"];

export default function Stat({ go }: { go: Go }) {
  const s = useStore();
  const all = useMemo(() => official(), []);

  const days = last7();
  const perDay = days.map((d) => {
    const rows = s.log.filter((x) => x.d === d);
    const ok = rows.filter((x) => x.ok).length;
    return { d, n: rows.length, ok, pct: rows.length ? ok / rows.length : null };
  });
  const weekN = perDay.reduce((a, b) => a + b.n, 0);
  const weekOk = perDay.reduce((a, b) => a + b.ok, 0);
  const weekPct = weekN ? weekOk / weekN : null;

  // argomenti: quelli toccati, dal più debole
  const topics = Object.entries(s.topic)
    .map(([t, v]) => ({ t: Number(t), ...v }))
    .filter((x) => x.n >= 3)
    .sort((a, b) => a.c / a.n - b.c / b.n);
  const weak = topics.filter((x) => x.c / x.n < 0.7).slice(0, 5);
  const strong = topics.filter((x) => x.c / x.n >= 0.85).length;

  const seen = new Set(Object.keys(s.leitner).filter((k) => k.startsWith("q:")).map((k) => k.slice(2)));
  Object.keys(s.mistakes).forEach((id) => seen.add(id));
  const touched = all.filter((q) => seen.has(q.id));
  const okAll = touched.filter((q) => { const t = s.topic[String(q.t)]; return t; });
  void okAll;

  const checks = Object.entries(s.checks)
    .map(([id, v]) => ({ id, ...v, pct: v.n ? v.r / v.n : 0 }))
    .filter((x) => x.n > 0)
    .sort((a, b) => a.pct - b.pct);

  const mocks = s.mock.slice(-8);
  const best = s.mock.length ? Math.max(...s.mock.map((m) => m.score)) : null;
  const avg = s.mock.length ? Math.round(s.mock.reduce((a, m) => a + m.score, 0) / s.mock.length) : null;

  return (
    <div className="space-y-3">
      <Back onClick={() => go("piu")}>আরও</Back>
      <Card className="!p-0 overflow-hidden">
        <div className="relative bg-[#F7F7F7] border-b-2 border-[#E5E5E5] px-4 py-4 flex items-center gap-3">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-[#E5E5E5] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#AFAFAF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> Statistiche · পরিসংখ্যান
            </div>
            <h1 className="mt-2 text-[21px] font-extrabold leading-tight tracking-[-0.02em] text-[#3C3C3C]">I miei progressi</h1>
            <p className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">সপ্তাহ · টপিক · মক · নিয়ম — সব এক পাতায়</p>
          </div>
          <Ring v={weekPct ?? 0} size={72} stroke={8} color="#FFC800">
            <div className="text-center">
              <div className="text-[17px] font-extrabold leading-none tnum text-[#3C3C3C]">{weekPct === null ? "—" : Math.round(weekPct * 100) + "%"}</div>
              <div className="text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#AFAFAF]">৭ দিন</div>
            </div>
          </Ring>
        </div>
      </Card>

      <Card>
        <Label it="Ultimi 7 giorni" bn="শেষ ৭ দিন" right={<span className="text-[11px] text-[#B8B8B8] tnum">{weekN} risposte</span>} />
        <div className="mt-2 flex items-end gap-1.5 h-[86px]">
          {perDay.map((x, i) => {
            const h = x.pct === null ? 4 : Math.max(6, Math.round(x.pct * 80));
            const d = new Date(x.d + "T12:00:00");
            return (
              <div key={x.d} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-[9px] text-[#B8B8B8] tnum">{x.n ? x.n : ""}</div>
                <div className="w-full rounded-[5px]" style={{ height: h, background: x.pct === null ? "#F7F7F7" : rateColor(x.pct) }} title={`${x.ok}/${x.n}`} />
                <div className="text-[9.5px] text-[#B8B8B8]">{wd[d.getDay()]}{i === 6 ? "*" : ""}</div>
              </div>
            );
          })}
        </div>
        {weekN === 0 && <Note>এই সপ্তাহে এখনো কোনো উত্তর দেওয়া হয়নি — «সরকারি Quiz» থেকে ১০টা প্রশ্ন দিয়ে শুরু করো।</Note>}
      </Card>

      <Card>
        <Label it="Argomenti più deboli" bn="দুর্বল টপিক" right={<span className="text-[11px] text-[#B8B8B8] tnum">{topics.length} টপিক পরীক্ষিত</span>} />
        {topics.length === 0 ? <Note>টপিক-ভিত্তিক ফলাফল দেখতে «প্রশ্ন ধরে» প্র্যাকটিস করো।</Note> : (
          <div className="mt-1.5 space-y-1.5">
            {(weak.length ? weak : topics.slice(0, 5)).map((x) => {
              const r = x.c / x.n;
              return (
                <button key={x.t} onClick={() => go("gov", { topic: x.t, n: 10 })}
                  className="press w-full text-left rounded-[11px] border border-[#F7F7F7] px-2 py-1.5">
                  <div className="flex items-center gap-2">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold text-[#3C3C3C] truncate">{x.t}. {topicName(x.t).it}</span>
                      <span className="block text-[10.5px] text-[#B8B8B8] truncate font-[Hind_Siliguri,ui-sans-serif]">{TOPIC_BN[x.t]?.title ?? topicName(x.t).bn}</span>
                    </span>
                    <span className="text-[11px] font-bold tnum shrink-0" style={{ color: rateColor(r) }}>{Math.round(r * 100)}%</span>
                    <span className="text-[10px] text-[#B8B8B8] tnum shrink-0">{x.c}/{x.n}</span>
                  </div>
                  <div className="mt-1"><Bar v={r} h={4} color={rateColor(r)} /></div>
                </button>
              );
            })}
            <div className="text-[10.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
              {weak.length ? "লাল/হলুদ টপিকগুলোয় আগে অনুশীলন করো।" : `সব পরীক্ষিত টপিক ৭০%-এর উপরে (${strong}টি ৮৫%-এর উপরে)।`}
            </div>
          </div>
        )}
      </Card>

      <Card>
        <Label it="Simulazioni d'esame" bn="মক পরীক্ষা" right={<span className="text-[11px] text-[#B8B8B8] tnum">{s.mock.length} totali</span>} />
        {s.mock.length === 0 ? <Note>এখনো কোনো মক দাওনি — ৩০ প্রশ্ন / ২০ মিনিট।</Note> : (
          <>
            <div className="grid grid-cols-3 gap-2 mt-1.5">
              {[{ v: best ?? "—", l: "best", b: "সেরা" }, { v: avg ?? "—", l: "media", b: "গড়" }, { v: s.mock.filter((m) => m.errors <= 3).length, l: "passate", b: "পাশ" }].map((x) => (
                <div key={x.l} className="rounded-[12px] bg-[#FAFAFA] border border-[#F7F7F7] px-2 py-2 text-center">
                  <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[16px] font-bold tnum text-[#3C3C3C]">{x.v}</div>
                  <div className="text-[9.5px] uppercase tracking-[0.06em] text-[#B8B8B8]">{x.l}</div>
                  <div className="text-[10px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{x.b}</div>
                </div>
              ))}
            </div>
            <div className="mt-2 space-y-1">
              {mocks.map((m, i) => (
                <div key={i} className="flex items-center gap-2 text-[11.5px]">
                  <span className="text-[#B8B8B8] tnum w-[74px] shrink-0">{m.date}</span>
                  <span className="flex-1"><Bar v={m.score / 30} h={5} color={m.errors <= 3 ? "#58CC02" : "#FF4B4B"} /></span>
                  <span className="tnum font-bold shrink-0" style={{ color: m.errors <= 3 ? "#58CC02" : "#EA2B2B" }}>{m.score}/30</span>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>

      <Card>
        <Label it="Regole controllate" bn="নিয়মের চেক" right={<span className="text-[11px] text-[#B8B8B8] tnum">{checks.length}/{MAESTRO_RULES.length}</span>} />
        {checks.length === 0 ? <Note>«Il maestro» → নিয়ম → ✔ ৩টা চেক প্রশ্ন দিয়ে শুরু করো।</Note> : (
          <div className="mt-1.5 space-y-1">
            {checks.slice(0, 6).map((x) => (
              <div key={x.id} className="flex items-center gap-2 text-[11.5px]">
                <span className="flex-1 truncate text-[#4B4B4B]">{MAESTRO_RULES.find((r) => r.id === x.id)?.bn}</span>
                <span className="text-[10px] text-[#B8B8B8] tnum">{x.r}/{x.n}</span>
                <span className="text-[11px] font-bold tnum" style={{ color: rateColor(x.pct) }}>{Math.round(x.pct * 100)}%</span>
              </div>
            ))}
            <div className="text-[10.5px] text-[#B8B8B8] font-[Hind_Siliguri,ui-sans-serif]">
              {(RULE_QUIZ as Record<string, unknown>) && `${Object.keys(RULE_QUIZ).length} নিয়মের মধ্যে ${checks.length}টি চেক করা হয়েছে।`}
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-2 gap-2">
        <Btn onClick={() => go("gov", { mode: "mistakes" })}>ভুলের খাতা</Btn>
        <Btn kind="sec" onClick={() => go("piano")}>১৬ দিনের প্ল্যান</Btn>
      </div>
    </div>
  );
}
