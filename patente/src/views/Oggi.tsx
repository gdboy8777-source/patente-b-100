// Home in stile Duolingo: serie (fiamma) + obiettivo XP + percorso a nodi.
// Le funzioni restano quelle di prima: una sola azione consigliata, readiness,
// accessi a segnali / pratica / esame.
import { LESSONS } from "../data/lessons";
import { OFFICIAL_META, official } from "../lib/official";
import { dayNumber, lessonDone, useStore, xpToday } from "../lib/store";
import { Btn, Card, Label, Note } from "../lib/ui";
import PathCard, { PathLine, type NodeState } from "../components/PathCard";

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

  const xp = xpToday(s);
  const goal = s.goal || 20;
  const pct = Math.min(100, Math.round((xp / goal) * 100));

  // ---- UNA sola azione consigliata ----
  const action = (() => {
    if (s.wrong.length >= 3) return { t: "ভুল হওয়া প্রশ্নগুলো আবার করো", b: `ভুলের খাতায় ${s.wrong.length}টি প্রশ্ন জমেছে`, cta: "ভুলের ড্রিল শুরু", f: () => go("gov", { mode: "mistakes" }) };
    if (!lessonDone(s, next.n)) return { t: `${next.bn} · পাঠ ${next.n}`, b: "এই পাঠটা আজ পড়ো — ১০ মিনিট", cta: "পাঠ শুরু করো", f: () => go("impara", { n: next.n }) };
    return { t: "আজকের মক পরীক্ষা", b: "৩০ প্রশ্ন · ২০ মিনিট · আসল নিয়মে", cta: "মক শুরু করো", f: () => go("gov", { mock: true }) };
  })();

  // solo i nodi intorno a quello attivo: la home resta corta
  const ai = Math.max(0, LESSONS.findIndex((l) => l.n === next.n));
  const near = LESSONS.slice(Math.max(0, ai - 1), Math.max(0, ai - 1) + 5);
  const nodeState = (n: number): NodeState => (lessonDone(s, n) ? "done" : n === next.n ? "current" : "todo");

  return (
    <div className="space-y-3.5">
      {/* ---- serie + obiettivo XP ---- */}
      <div className="flex items-center gap-3 px-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[24px] leading-none">🔥</span>
          <span className="text-[20px] font-extrabold tnum" style={{ color: "#FF9600" }}>{s.streak.n}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[22px] leading-none">💎</span>
          <span className="text-[20px] font-extrabold tnum" style={{ color: "#1CB0F6" }}>{s.xp}</span>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="text-[22px] leading-none">❤️</span>
          <span className="text-[20px] font-extrabold tnum" style={{ color: "#FF4B4B" }}>5</span>
        </div>
      </div>

      <Card className="!p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#AFAFAF]">Giorno {day} · {doneLessons}/16</div>
            <h1 className="mt-1 font-[Hind_Siliguri,ui-sans-serif] text-[19px] leading-[1.3] font-extrabold text-[#3C3C3C]">
              স্বাগতম! আজ একটাই কাজ।
            </h1>
            <p className="mt-0.5 text-[12.5px] leading-[1.5] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
              বাংলায় বুঝিয়ে দেব, পরীক্ষার ইতালিয়ান শব্দসহ।
            </p>
          </div>
          <div className="w-[64px] h-[64px] rounded-full grid place-items-center shrink-0"
            style={{ background: `conic-gradient(#58CC02 ${pct * 3.6}deg, #E5E5E5 0deg)` }}>
            <div className="w-[50px] h-[50px] rounded-full bg-white grid place-items-center">
              <div className="text-center">
                <div className="text-[14px] font-extrabold leading-none tnum text-[#3C3C3C]">{xp}</div>
                <div className="text-[9px] font-extrabold text-[#AFAFAF] tnum">/{goal} XP</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 h-[14px] rounded-full bg-[#E5E5E5] overflow-hidden">
          <div className="h-full rounded-full" style={{ width: pct + "%", background: "#58CC02", boxShadow: "inset 0 -2px 0 rgba(0,0,0,.08)" }} />
        </div>
        <div className="mt-1 text-[11px] font-extrabold text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
          আজকের লক্ষ্য {goal} XP · বাকি {Math.max(0, goal - xp)} XP
        </div>
      </Card>

      {/* ---- la prossima azione, una sola ---- */}
      <Card className="!p-4">
        <div className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#AFAFAF]">Prossimo passo</div>
        <div className="mt-1 text-[17px] font-extrabold leading-[1.3] text-[#3C3C3C] font-[Hind_Siliguri,ui-sans-serif]">{action.t}</div>
        <div className="text-[12.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{action.b}</div>
        <Btn full className="mt-3" onClick={action.f}>{action.cta}</Btn>
        <button onClick={tour} className="press mt-2 w-full min-h-[38px] text-[12px] font-extrabold text-[#1CB0F6] underline underline-offset-2 font-[Hind_Siliguri,ui-sans-serif]">
          আমি কীভাবে পড়ব? · ছোট ট্যুর দেখাও
        </button>
      </Card>

      {/* ---- percorso a nodi ---- */}
      <Card className="!p-4">
        <Label it="Il tuo percorso" bn="তোমার ১৬ দিনের পথ" right={<Btn kind="sec" className="!min-h-[32px] !text-[12px] !px-3" onClick={() => go("impara")}>সব পাঠ</Btn>} />
        <div className="mt-1 flex flex-col items-center gap-0.5">
          {near.map((l, i) => (
            <div key={l.n} className="w-full flex flex-col items-center">
              {i > 0 && <PathLine />}
              <PathCard state={nodeState(l.n)} label={l.it} bn={l.bn}
                kind={l.audio ? "audio" : "book"}
                offset={[0, 34, 52, 34, 0][i % 5]}
                onClick={() => (nodeState(l.n) === "current" ? go("lezione", { topics: l.topics, title: `Lezione ${l.n}` }) : go("impara", { n: l.n }))} />
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Btn onClick={() => go("lezione", { topics: next.topics, title: `Lezione ${next.n}` })}>Lezione · পাঠ</Btn>
          <Btn kind="sec" onClick={() => go("impara", { n: next.n })}>পড়ে শেখো</Btn>
        </div>
      </Card>

      {/* ---- a che punto sei ---- */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { v: `${answered}`, l: "risposte", b: "উত্তর দেওয়া" },
          { v: `${s.wrong.length}`, l: "errori aperti", b: "ভুল বাকি" },
          { v: `${unseen}`, l: "mai viste", b: "নতুন প্রশ্ন" },
        ].map((x) => (
          <div key={x.l} className="bg-white rounded-2xl border-2 border-[#E5E5E5] card-elev px-2 py-3 text-center">
            <div className="text-[19px] font-extrabold leading-none tnum text-[#58CC02]">{x.v}</div>
            <div className="mt-1 text-[9.5px] font-extrabold uppercase tracking-[0.07em] text-[#B8B8B8] leading-tight">{x.l}</div>
            <div className="text-[11px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.b}</div>
          </div>
        ))}
      </div>

      <button onClick={() => go("esame")}
        className="press w-full text-left rounded-2xl border-2 border-[#E6A800] bg-[#FFC800] px-3.5 py-3 text-[#4B4B4B]"
        style={{ boxShadow: "0 4px 0 #E6A800" }}>
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-white/40 grid place-items-center text-[16px] shrink-0">🏆</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13.5px] font-extrabold leading-tight font-[Hind_Siliguri,ui-sans-serif]">Il mio esame · পুরো রিহার্সাল</span>
            <span className="block text-[11.5px] font-bold opacity-70 font-[Hind_Siliguri,ui-sans-serif] leading-tight">৩০ প্রশ্ন · ২০ মিনিট · পরীক্ষার স্ক্রিন</span>
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-60"><path d="M9 6l6 6-6 6" stroke="#4B4B4B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={() => go("segnali")} className="press text-left bg-white rounded-2xl border-2 border-[#E5E5E5] card-elev p-3 min-h-[84px]">
          <div className="text-[17px]">🛑</div>
          <div className="mt-1 text-[13px] font-extrabold text-[#3C3C3C] font-[Hind_Siliguri,ui-sans-serif]">সাইন ও ছবি</div>
          <div className="text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">সরকারি {OFFICIAL_META.figs}টি ছবি</div>
        </button>
        <button onClick={() => go("pratica")} className="press text-left bg-white rounded-2xl border-2 border-[#E5E5E5] card-elev p-3 min-h-[84px]">
          <div className="text-[17px]">🚗</div>
          <div className="mt-1 text-[13px] font-extrabold text-[#3C3C3C] font-[Hind_Siliguri,ui-sans-serif]">প্র্যাকটিক্যাল</div>
          <div className="text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">গাড়ি চালানোর প্রস্তুতি</div>
        </button>
      </div>

      {/* ---- readiness gate ---- */}
      <Card>
        <Label it="Sei pronto per l'esame?" bn="পরীক্ষার জন্য তৈরি তো?" right={<span className="text-[11px] tnum text-[#B8B8B8]">{last5.length}/5 mocks</span>} />
        <div className="space-y-1.5">
          {[
            { ok: ready5, l: "শেষ ৫টি মক দেওয়া হয়েছে", b: `${last5.length}/5` },
            { ok: allZero, l: "শেষ ৫টিতেই ০ ভুল (নিজের লক্ষ্য ৩০/৩০)", b: allZero ? "✓" : "—" },
            { ok: s.wrong.length === 0, l: "কোনো ভুল খাতায় বাকি নেই", b: `${s.wrong.length}` },
          ].map((r) => (
            <div key={r.l} className="flex items-center gap-2 text-[12.5px]">
              <span className={`w-[18px] h-[18px] rounded-full grid place-items-center shrink-0 ${r.ok ? "bg-[#58CC02]" : "bg-[#E5E5E5]"}`}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke={r.ok ? "#fff" : "#c3d9d1"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="flex-1 text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{r.l}</span>
              <span className="text-[11px] tnum text-[#B8B8B8]">{r.b}</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-xl px-2.5 py-2 text-[12px] leading-[1.55]"
          style={{ background: allZero ? "#EEFBE5" : passable ? "#FFF7E6" : "#F7F7F7", color: allZero ? "#58A700" : passable ? "#8a6a12" : "#4B4B4B" }}>
          {allZero ? "দারুণ — নিজের ৩০/৩০ লক্ষ্য পূরণ হয়েছে।" :
            passable ? "সরকারি নিয়মে পাশ (৩ ভুল পর্যন্ত), কিন্তু নিজের লক্ষ্য ৩০/৩০ এখনো হয়নি।" :
              ready5 ? "শেষ মকে ৪ বা বেশি ভুল ছিল — এখনো পাশ নয়।" : "কমপক্ষে ৫টি পুরো মক দাও, তারপর হিসাব হবে।"}
          <span className="block text-[11px] text-[#B8B8B8] mt-0.5">এটা অ্যাপের পরামর্শ, মন্ত্রণালয়ের নিয়ম নয়।</span>
        </div>
      </Card>

      <Note>
        প্রশ্নগুলো সরকারি তালিকা (MIT) থেকে হুবহু নেওয়া — {OFFICIAL_META.n}টি উক্তি, {OFFICIAL_META.quesiti}টি quesito।
        ব্যাখ্যা বাংলায়, প্রশ্ন ইতালিয়ানে। · প্রশ্ন অপরিবর্তিত, ব্যাখ্যা এই অ্যাপের।
      </Note>
    </div>
  );
}
