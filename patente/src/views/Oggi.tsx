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
    if (s.wrong.length >= 3) return { t: "ভুল হওয়া প্রশ্নগুলো আবার করো", b: `ভুলের খাতায় ${s.wrong.length}টি প্রশ্ন জমেছে`, cta: "ভুলের ড্রিল শুরু", f: () => go("gov", { mode: "mistakes" }) , tone: "#e0454f" };
    if (!lessonDone(s, next.n)) return { t: `পাঠ ${next.n}: ${next.bn}`, b: "এই পাঠটা আজ পড়ো — ১০ মিনিট", cta: "পাঠ শুরু করো", f: () => go("impara", { n: next.n }) , tone: "#0b6b52" };
    return { t: "আজকের মক পরীক্ষা", b: "৩০ প্রশ্ন · ২০ মিনিট · আসল নিয়মে", cta: "মক শুরু করো", f: () => go("gov", { mock: true }) , tone: "#2f6dbd" };
  })();

  return (
    <div className="space-y-3.5">
      <div className="relative mesh grain overflow-hidden rounded-[26px] p-5 text-white hero-glow">
        <div className="relative flex items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b7e64a]" /> দিন {day} · {doneLessons}/16 পাঠ
            </div>
            <h1 className="mt-2.5 font-[Outfit,ui-sans-serif] text-[23px] leading-[1.18] font-extrabold tracking-[-0.025em]">
              স্বাগতম! আজ একটাই কাজ।
            </h1>
            <p className="mt-1 text-[13px] leading-[1.55] text-[#c7e6d8] font-[Hind_Siliguri,ui-sans-serif]">
              বাংলায় বুঝিয়ে দেব, পরীক্ষার ইতালিয়ান শব্দমন্ত্রও শেখাব। তুমি প্রস্তুত না হলে পরের ধাপে যেতে হবে না।
            </p>
          </div>
          <Ring v={doneLessons / 16} size={74} stroke={8} color="#b7e64a">
            <div className="text-center">
              <div className="font-[Outfit,ui-sans-serif] text-[18px] font-extrabold leading-none tnum">{doneLessons}</div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#a9d6c2]">/16</div>
            </div>
          </Ring>
        </div>
      </div>

      {/* ---- la prossima azione, una sola ---- */}
      <Card className="!p-0 overflow-hidden" >
        <div className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: action.tone }}>এখন এটাই করো · prossimo passo</div>
          <div className="mt-1 font-[Outfit,ui-sans-serif] text-[18px] font-extrabold leading-[1.25] text-[#0b1a24]">{action.t}</div>
          <div className="text-[12.5px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">{action.b}</div>
          <Btn full className="mt-3" onClick={action.f}>{action.cta} →</Btn>
          <button onClick={tour} className="press mt-2 w-full min-h-[38px] text-[12px] font-semibold text-[#2f6dbd] underline underline-offset-2">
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
          <div key={x.l} className="bg-white rounded-[18px] border border-[#dcebe7] card-elev px-2 py-3 text-center">
            <div className="font-[Outfit,ui-sans-serif] text-[19px] font-extrabold leading-none tnum text-[#0b6b52]">{x.v}</div>
            <div className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#8ba3ad] leading-tight">{x.l}</div>
            <div className="text-[11px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.b}</div>
          </div>
        ))}
      </div>

      {/* ---- percorso ---- */}
      <Card>
        <Label it="Il tuo percorso" bn="তোমার ১৬ দিনের পথ" right={<Btn kind="sec" className="!min-h-[32px] !text-[12px]" onClick={() => go("impara")}>সব পাঠ</Btn>} />
        <div className="grid grid-cols-8 gap-1.5">
          {LESSONS.map((l) => (
            <button key={l.n} onClick={() => go("impara", { n: l.n })}
              className={`press min-h-[38px] rounded-[10px] text-[11.5px] font-bold tnum border ${lessonDone(s, l.n) ? "bg-[#eaf7f1] text-[#0b6b52] border-[#bfe9d5]" : l.n === next.n ? "bg-[#0b6b52] text-white border-[#0b6b52]" : "bg-white text-[#8ba3ad] border-[#e8f2ee]"}`}>
              {l.n}
            </button>
          ))}
        </div>
      </Card>

      <button onClick={() => go("esame")} className="press w-full text-left rounded-[18px] border border-[#0b6b52] bg-[#0b6b52] px-3.5 py-3 text-white card-elev">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-[11px] bg-white/15 border border-white/20 grid place-items-center text-[16px] shrink-0">🎓</span>
          <span className="min-w-0 flex-1">
            <span className="block font-[Outfit,ui-sans-serif] text-[13.5px] font-bold leading-tight">Il mio esame · পুরো রিহার্সাল</span>
            <span className="block text-[11.5px] text-[#bfe6d5] font-[Hind_Siliguri,ui-sans-serif] leading-tight">৩০ প্রশ্ন · ২০ মিনিট · পরীক্ষার স্ক্রিন</span>
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-80"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={() => go("segnali")} className="press text-left bg-white rounded-[18px] border border-[#dcebe7] card-elev p-3 min-h-[84px]">
          <div className="text-[17px]">🛑</div>
          <div className="mt-1 font-[Outfit,ui-sans-serif] text-[13px] font-bold text-[#0b1a24]">সাইন ও ছবি</div>
          <div className="text-[11.5px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">সরকারি {OFFICIAL_META.figs}টি ছবি</div>
        </button>
        <button onClick={() => go("pratica")} className="press text-left bg-white rounded-[18px] border border-[#dcebe7] card-elev p-3 min-h-[84px]">
          <div className="text-[17px]">🚗</div>
          <div className="mt-1 font-[Outfit,ui-sans-serif] text-[13px] font-bold text-[#0b1a24]">প্র্যাকটিক্যাল</div>
          <div className="text-[11.5px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">গাড়ি চালানোর প্রস্তুতি</div>
        </button>
      </div>

      {/* ---- readiness gate ---- */}
      <Card>
        <Label it="Sei pronto per l'esame?" bn="পরীক্ষার জন্য তৈরি তো?" right={<span className="text-[11px] tnum text-[#8ba3ad]">{last5.length}/5 mocks</span>} />
        <div className="space-y-1.5">
          {[
            { ok: ready5, l: "শেষ ৫টি মক দেওয়া হয়েছে", b: `${last5.length}/5` },
            { ok: allZero, l: "শেষ ৫টিতেই ০ ভুল (নিজের লক্ষ্য ৩০/৩০)", b: allZero ? "✓" : "—" },
            { ok: s.wrong.length === 0, l: "কোনো ভুল খাতায় বাকি নেই", b: `${s.wrong.length}` },
          ].map((r) => (
            <div key={r.l} className="flex items-center gap-2 text-[12.5px]">
              <span className={`w-[18px] h-[18px] rounded-full grid place-items-center shrink-0 ${r.ok ? "bg-[#12a37c]" : "bg-[#e8f2ee]"}`}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke={r.ok ? "#fff" : "#c3d9d1"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="flex-1 text-[#24384a] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{r.l}</span>
              <span className="text-[11px] tnum text-[#8ba3ad]">{r.b}</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-[12px] px-2.5 py-2 text-[12px] leading-[1.55]" style={{ background: allZero ? "#f1fbf6" : passable ? "#fff9ec" : "#f7fbf9", color: allZero ? "#0b6b52" : passable ? "#7a5a10" : "#4a6172" }}>
          {allZero ? "দারুণ — নিজের ৩০/৩০ লক্ষ্য পূরণ হয়েছে।" :
            passable ? "সরকারি নিয়মে পাশ (৩ ভুল পর্যন্ত), কিন্তু নিজের লক্ষ্য ৩০/৩০ এখনো হয়নি।" :
              ready5 ? "শেষ মকে ৪ বা বেশি ভুল ছিল — এখনো পাশ নয়।" : "কমপক্ষে ৫টি পুরো মক দাও, তারপর হিসাব হবে।"}
          <span className="block text-[11px] text-[#8ba3ad] mt-0.5">এটা অ্যাপের পরামর্শ, মন্ত্রণালয়ের নিয়ম নয়।</span>
        </div>
      </Card>

      <Note>
        প্রশ্নগুলো সরকারি তালিকা (MIT) থেকে হুবহু নেওয়া — {OFFICIAL_META.n}টি উক্তি, {OFFICIAL_META.quesiti}টি quesito।
        ব্যাখ্যা বাংলায়, প্রশ্ন ইতালিয়ানে। · প্রশ্ন অপরিবর্তিত, ব্যাখ্যা এই অ্যাপের।
      </Note>
    </div>
  );
}
