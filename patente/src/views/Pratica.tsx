import { useState } from "react";
import { LEGAL, PREDRIVE, MANOEUVRES, EXAM_PHASES } from "../data/practical";
import { CAR } from "../data/car";
import { Btn, Card, Label, Note } from "../lib/ui";
import type { Go } from "../lib/nav";

const TABS = [
  ["prima", "গাড়িতে ওঠার আগে"],
  ["comandi", "কন্ট্রোল"],
  ["manovre", "ম্যানুভার"],
  ["esame", "পরীক্ষা ও নিয়ম"],
  ["sim", "সিমুলেশন"],
] as const;
type Tab = (typeof TABS)[number][0];

export default function Pratica({ go }: { go: Go }) {
  const [tab, setTab] = useState<Tab>("prima");
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="bg-[#F7F7F7] border-b border-black/[.06] px-4 pt-3.5 pb-3">
          <h1 className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">প্র্যাকটিক্যাল</h1>
          <p className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">তত্ত্ব পাশের পর আসল ড্রাইভিং ক্লাস ও পরীক্ষা বোঝার জন্য</p>
        </div>
        <div className="flex gap-1.5 overflow-x-auto p-2">
          {TABS.map(([k, bn]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`press shrink-0 rounded-full px-3 min-h-[38px] text-[12px] font-bold border ${tab === k ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white text-[#4B4B4B] border-[#E5E5E5]"}`}>
              {bn}
            </button>
          ))}
        </div>
      </Card>

      {tab === "prima" && (
        <>
          <Card>
            <Label it="Giro di controllo prima di partire" bn="রওনার আগে ধাপে ধাপে চেক" />
            <ol className="space-y-2">
              {PREDRIVE.map((x, i) => (
                <li key={x.it} className="flex gap-2.5 rounded-[12px] bg-[#FAFAFA] px-2.5 py-2">
                  <span className="w-[22px] h-[22px] rounded-full bg-[#58CC02] text-white grid place-items-center text-[11px] font-bold shrink-0 tnum">{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-semibold text-[#3C3C3C] leading-tight">{x.it}</span>
                    <span className="block text-[12.5px] text-[#58CC02] font-[Hind_Siliguri,ui-sans-serif] leading-snug">{x.bn}</span>
                    <span className="block text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-snug">{x.tip}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Card>
          <Note>এই তালিকা প্রস্তুতির জন্য, ইন্সট্রাক্টরের বিকল্প নয়। · Questa lista è preparazione, non sostituisce l'istruttore.</Note>
        </>
      )}

      {tab === "comandi" && (
        <Card>
          <Label it="Comandi principali" bn="মূল কন্ট্রোল — ম্যানুয়াল ও অটোমেটিক" right={<Btn kind="sec" className="!min-h-[34px] !text-[12px]" onClick={() => go("car")}>গাড়ি 3D</Btn>} />
          <div className="space-y-1 mb-3">
            {CAR.slice(0, 26).map((c: any) => (
              <div key={c.id} className="flex items-baseline gap-2 rounded-[10px] border border-[#F7F7F7] px-2.5 py-1.5">
                <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-semibold text-[#3C3C3C]">{c.it}</span>
                <span className="ml-auto text-right text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{c.bn}</span>
              </div>
            ))}
          </div>
          <Note>ম্যানুয়াল গাড়িতে তিনটি প্যাডাল (ক্লাচ-ব্রেক-অ্যাক্সিলারেটর); অটোমেটিকে ক্লাচ নেই, শুধু ব্রেক আর অ্যাক্সিলারেটর।</Note>
        </Card>
      )}

      {tab === "manovre" && (
        <div className="space-y-2.5">
          {MANOEUVRES.map((m) => (
            <Card key={m.id}>
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14.5px] font-bold text-[#3C3C3C]">{m.it}</div>
              <div className="text-[13px] text-[#58CC02] font-[Hind_Siliguri,ui-sans-serif] font-semibold">{m.bn}</div>
              <ol className="mt-2 space-y-1">
                {m.steps.map((s, i) => (
                  <li key={i} className="flex gap-2 text-[12.5px] leading-[1.5] text-[#4B4B4B]">
                    <span className="tnum font-bold text-[#58CC02] shrink-0">{i + 1}.</span>
                    <span className="min-w-0"><span>{s}</span><span className="block font-[Hind_Siliguri,ui-sans-serif] text-[#AFAFAF]">{m.bnSteps[i]}</span></span>
                  </li>
                ))}
              </ol>
            </Card>
          ))}
          <Note>রাস্তায় একা ম্যানুভার প্র্যাকটিস কোরো না — ইন্সট্রাক্টরের সঙ্গে, ফোলিও রোজার শর্ত মেনে।</Note>
        </div>
      )}

      {tab === "esame" && (
        <>
          <Card>
            <Label it="Fasi della prova pratica" bn="প্র্যাকটিক্যাল পরীক্ষার ধাপ" />
            <div className="space-y-2">
              {EXAM_PHASES.map((p, i) => (
                <div key={p.it} className="flex gap-2.5">
                  <span className="w-[22px] h-[22px] rounded-full bg-[#58CC02] text-white grid place-items-center text-[11px] font-bold shrink-0 tnum">{i + 1}</span>
                  <div>
                    <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-semibold text-[#3C3C3C]">{p.it}</div>
                    <div className="text-[12.5px] text-[#58CC02] font-[Hind_Siliguri,ui-sans-serif]">{p.bn}</div>
                    <div className="text-[11.5px] text-[#AFAFAF]">{p.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <Label it="Regole e date (dati versionati)" bn="নিয়ম ও তারিখ — কোনটা এখন চালু" />
            <div className="space-y-2">
              {LEGAL.map((l) => (
                <div key={l.id} className={`rounded-[13px] border p-2.5 ${l.status === "in-vigore" ? "border-[#E3F6D2] bg-[#f2f7ff]" : "border-[#FFE9A8] bg-[#FFF8E1]"}`}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`text-[9.5px] font-bold uppercase tracking-[0.08em] rounded-full px-1.5 py-[1px] ${l.status === "in-vigore" ? "bg-[#58CC02] text-white" : "bg-[#c98a12] text-white"}`}>
                      {l.status === "in-vigore" ? "in vigore" : "non in vigore"}
                    </span>
                    <span className="text-[10px] text-[#B8B8B8]">{l.effective}</span>
                  </div>
                  <div className="text-[12.5px] leading-[1.5] text-[#4B4B4B]">{l.it}</div>
                  <div className="mt-1 text-[12px] leading-[1.55] text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif]">{l.bn}</div>
                  {l.note && <div className="mt-1 text-[11.5px] leading-[1.5] text-[#AFAFAF]">{l.note}</div>}
                  {l.noteBn && <div className="text-[11.5px] leading-[1.55] text-[#7a5e15] font-[Hind_Siliguri,ui-sans-serif]">{l.noteBn}</div>}
                  <a href={l.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-[11px] text-[#58CC02] underline break-words">{l.source}</a>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      {tab === "sim" && (
        <Card>
          <Label it="Simulazioni 3D e scenari" bn="সিমুলেশন ও দৃশ্য" />
          <div className="grid grid-cols-2 gap-2">
            <Btn onClick={() => go("sim")}>সিমুলেশন খোলো</Btn>
            <Btn kind="sec" onClick={() => go("car")}>গাড়ি 3D</Btn>
          </div>
          <Note>সিমুলেশন শেখার জন্য, গাড়ি চালানো শেখার আসল প্র্যাকটিস নয়।</Note>
        </Card>
      )}
    </div>
  );
}
