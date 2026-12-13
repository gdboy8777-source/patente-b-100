import { LESSONS } from "../data/lessons";
import { OFFICIAL_META, official } from "../lib/official";
import { dayNumber, lessonDone, useStore } from "../lib/store";
import { Btn, Card, Label, Note, Ring } from "../lib/ui";

import type { Go } from "../lib/nav";

export default function Oggi({ go, tour }: { go: Go; tour: () => void }) {
  const s = useStore();
  const day = Math.max(1, dayNumber(s));
  const next = LESSONS.find((l) => !lessonDone(s, l.n)) ?? LESSONS[LESSONS.length - 1];
  const doneLessons = LESSONS.filter((l) => lessonDone(s, l.n)).length;
  const answered = Object.values(s.topic).reduce((a, t) => a + t.n, 0);
  const last5 = s.mock.slice(-5);
  const ready5 = last5.length >= 5;
  const allZero = ready5 && last5.every((m) => m.errors === 0);
  const passable = last5.length > 0 && last5.every((m) => m.errors <= 3);
  const unseen = official().filter((q) => !s.leitner["q:" + q.id]).length;

  // ---- UNA sola azione consigliata ----
  const action = (() => {
    if (s.wrong.length >= 3) return { t: "ভুল হওয়া প্রশ্নগুলো আবার করো", b: `ভুলের খাতায় ${s.wrong.length}টি প্রশ্ন জমেছে`, cta: "ভুলের ড্রিল শুরু", f: () => go("gov", { mode: "mistakes" }) , tone: "#FF3B30" };
    if (!lessonDone(s, next.n)) return { t: `পাঠ ${next.n}: ${next.bn}`, b: "এই পাঠটা আজ পড়ো — ১০ মিনিট", cta: "পাঠ শুরু করো", f: () => go("impara", { n: next.n }) , tone: "#0A84FF" };
    return { t: "আজকের মক পরীক্ষা", b: "৩০ প্রশ্ন · ২০ মিনিট · আসল নিয়মে", cta: "মক শুরু করো", f: () => go("gov", { mock: true }) , tone: "#0A84FF" };
  })();

  return (
    <div className="space-y-3.5">
      <Card className="!p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#8E8E93]">Giorno {day} · {doneLessons}/16</div>
            <h1 className="mt-1 font-[Hind_Siliguri,ui-sans-serif] text-[19px] leading-[1.3] font-semibold tracking-[-0.01em] text-[#1C1C1E]">
              স্বাগতম! আজ একটাই কাজ।
            </h1>
            <p className="mt-1 text-[13px] leading-[1.5] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">
              বাংলায় বুঝিয়ে দেব, পরীক্ষার ইতালিয়ান শব্দসহ।
            </p>
          </div>
          <Ring v={doneLessons / 16} size={62} stroke={6} color="#0A84FF">
            <div className="text-center">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-semibold leading-none tnum text-[#1C1C1E]">{doneLessons}</div>
              <div className="text-[9px] font-medium text-[#8E8E93]">/16</div>
            </div>
          </Ring>
        </div>
      </Card>

      {/* ---- la prossima azione, una sola ---- */}
      <Card className="!p-0 overflow-hidden" >
        <div className="p-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#8E8E93]">Prossimo passo</div>
          <div className="mt-1 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-semibold leading-[1.3] text-[#1C1C1E]">{action.t}</div>
          <div className="text-[12.5px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">{action.b}</div>
          <Btn full className="mt-3" onClick={action.f}>{action.cta} →</Btn>
          <button onClick={tour} className="press mt-2 w-full min-h-[38px] text-[12px] font-semibold text-[#0A84FF] underline underline-offset-2">
            আমি কীভাবে পড়ব? · ছোট ট্যুর দেখাও
          </button>
        </div>
      </Card>

      {/* ---- a che punto sei ---- */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { v: `${answered}`, l: "risposte", b: "উত্তর দেওয়া" },
          { v: `${s.wrong.length}`, l: "errori aperti", b: "ভুল বাকি" },
          { v: `${unseen}`, l: "mai viste", b: "নতুন প্রশ্ন" },
        ].map((x) => (
          <div key={x.l} className="bg-white rounded-[18px] border border-[#E5E5EA] card-elev px-2 py-3 text-center">
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-extrabold leading-none tnum text-[#0A84FF]">{x.v}</div>
            <div className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#A1A1A6] leading-tight">{x.l}</div>
            <div className="text-[11px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.b}</div>
          </div>
        ))}
      </div>

      {/* ---- percorso ---- */}
      <Card>
        <Label it="Il tuo percorso" bn="তোমার ১৬ দিনের পথ" right={<Btn kind="sec" className="!min-h-[32px] !text-[12px]" onClick={() => go("impara")}>সব পাঠ</Btn>} />
        <div className="grid grid-cols-8 gap-1.5">
          {LESSONS.map((l) => (
            <button key={l.n} onClick={() => go("impara", { n: l.n })}
              className={`press min-h-[38px] rounded-[10px] text-[11.5px] font-bold tnum border ${lessonDone(s, l.n) ? "bg-[#EEF4FF] text-[#0A84FF] border-[#D6E7FF]" : l.n === next.n ? "bg-[#0A84FF] text-white border-[#0A84FF]" : "bg-white text-[#A1A1A6] border-[#E5E5EA]"}`}>
              {l.n}
            </button>
          ))}
        </div>
      </Card>

      <button onClick={() => go("esame")} className="press w-full text-left rounded-[18px] border border-[#0A84FF] bg-[#0A84FF] px-3.5 py-3 text-white card-elev">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-[11px] bg-white/15 border border-white/20 grid place-items-center text-[16px] shrink-0">🎓</span>
          <span className="min-w-0 flex-1">
            <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold leading-tight">Il mio esame · পুরো রিহার্সাল</span>
            <span className="block text-[11.5px] text-[#CFE3FF] font-[Hind_Siliguri,ui-sans-serif] leading-tight">৩০ প্রশ্ন · ২০ মিনিট · পরীক্ষার স্ক্রিন</span>
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-80"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={() => go("segnali")} className="press text-left bg-white rounded-[18px] border border-[#E5E5EA] card-elev p-3 min-h-[84px]">
          <div className="text-[17px]">🛑</div>
          <div className="mt-1 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold text-[#1C1C1E]">সাইন ও ছবি</div>
          <div className="text-[11.5px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">সরকারি {OFFICIAL_META.figs}টি ছবি</div>
        </button>
        <button onClick={() => go("pratica")} className="press text-left bg-white rounded-[18px] border border-[#E5E5EA] card-elev p-3 min-h-[84px]">
          <div className="text-[17px]">🚗</div>
          <div className="mt-1 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold text-[#1C1C1E]">প্র্যাকটিক্যাল</div>
          <div className="text-[11.5px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">গাড়ি চালানোর প্রস্তুতি</div>
        </button>
      </div>

      {/* ---- readiness gate ---- */}
      <Card>
        <Label it="Sei pronto per l'esame?" bn="পরীক্ষার জন্য তৈরি তো?" right={<span className="text-[11px] tnum text-[#A1A1A6]">{last5.length}/5 mocks</span>} />
        <div className="space-y-1.5">
          {[
            { ok: ready5, l: "শেষ ৫টি মক দেওয়া হয়েছে", b: `${last5.length}/5` },
            { ok: allZero, l: "শেষ ৫টিতেই ০ ভুল (নিজের লক্ষ্য ৩০/৩০)", b: allZero ? "✓" : "—" },
            { ok: s.wrong.length === 0, l: "কোনো ভুল খাতায় বাকি নেই", b: `${s.wrong.length}` },
          ].map((r) => (
            <div key={r.l} className="flex items-center gap-2 text-[12.5px]">
              <span className={`w-[18px] h-[18px] rounded-full grid place-items-center shrink-0 ${r.ok ? "bg-[#34C759]" : "bg-[#E5E5EA]"}`}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke={r.ok ? "#fff" : "#c3d9d1"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="flex-1 text-[#3A3A3C] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{r.l}</span>
              <span className="text-[11px] tnum text-[#A1A1A6]">{r.b}</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-[12px] px-2.5 py-2 text-[12px] leading-[1.55]" style={{ background: allZero ? "#EAF7EE" : passable ? "#FFF8E8" : "#F7F7FA", color: allZero ? "#0A84FF" : passable ? "#8A6A12" : "#48484A" }}>
          {allZero ? "দারুণ — নিজের ৩০/৩০ লক্ষ্য পূরণ হয়েছে।" :
            passable ? "সরকারি নিয়মে পাশ (৩ ভুল পর্যন্ত), কিন্তু নিজের লক্ষ্য ৩০/৩০ এখনো হয়নি।" :
              ready5 ? "শেষ মকে ৪ বা বেশি ভুল ছিল — এখনো পাশ নয়।" : "কমপক্ষে ৫টি পুরো মক দাও, তারপর হিসাব হবে।"}
          <span className="block text-[11px] text-[#A1A1A6] mt-0.5">এটা অ্যাপের পরামর্শ, মন্ত্রণালয়ের নিয়ম নয়।</span>
        </div>
      </Card>

      <Note>
        প্রশ্নগুলো সরকারি তালিকা (MIT) থেকে হুবহু নেওয়া — {OFFICIAL_META.n}টি উক্তি, {OFFICIAL_META.quesiti}টি quesito।
        ব্যাখ্যা বাংলায়, প্রশ্ন ইতালিয়ানে। · প্রশ্ন অপরিবর্তিত, ব্যাখ্যা এই অ্যাপের।
      </Note>
    </div>
  );
}
