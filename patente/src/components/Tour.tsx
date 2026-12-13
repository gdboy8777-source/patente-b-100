import { useState } from "react";
import { Btn } from "../lib/ui";

const STEPS = [
  { i: "🌱", t: "তুমি এখানেই শুরু করবে", b: "প্রতিদিন শুরুর পাতায় একটাই কাজ দেখাবে। শুধু সেই বোতামটা চাপো — ব্যস।" },
  { i: "📚", t: "শেখা / পাঠ", b: "১৬টি পাঠ। প্রতিটি পাঠে ইতালিয়ান শব্দ, বাংলা ব্যাখ্যা, ছবি, করণীয় আর ৩টি সরকারি প্রশ্ন।" },
  { i: "🛑", t: "সাইন ও ছবি", b: "সরকারি {N}টি ছবি — টপিক ধরে সাজানো। ছবিতে চাপ দিলে তার সঙ্গে যুক্ত প্রশ্নগুলো দেখা যাবে।" },
  { i: "✅", t: "সরকারি Quiz", b: "২৫ টপিকের প্র্যাকটিস, ভুলের খাতা, আর আসল নিয়মে মক: ৩০ প্রশ্ন, ২০ মিনিট, সর্বোচ্চ ৩ ভুল।" },
  { i: "🚗", t: "প্র্যাকটিক্যাল", b: "তত্ত্ব পাশের পর কী শিখবে: গাড়িতে ওঠা, কন্ট্রোল, ম্যানুভার, পরীক্ষার ধাপ আর নিয়মের তারিখ।" },
];

export default function Tour({ onClose, figs }: { onClose: () => void; figs: number }) {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  const last = i === STEPS.length - 1;
  return (
    <div className="fixed inset-0 z-[60] bg-[#1C1C1E]/55 backdrop-blur-sm grid place-items-end sm:place-items-center p-3">
      <div className="w-full max-w-md bg-white rounded-[24px] p-5 shadow-2xl">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {STEPS.map((_, k) => (
              <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-[#34C759]" : "w-1.5 bg-[#E5E5EA]"}`} />
            ))}
          </div>
          <button onClick={onClose} className="press ml-auto text-[12px] font-semibold text-[#A1A1A6] min-h-[34px] px-2">বাদ দাও</button>
        </div>
        <div className="mt-3 text-[30px] leading-none">{s.i}</div>
        <div className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-extrabold text-[#1C1C1E] leading-tight">{s.t}</div>
        <div className="mt-1.5 text-[13.5px] leading-[1.6] text-[#48484A] font-[Hind_Siliguri,ui-sans-serif]">
          {s.b.replace("{N}", String(figs))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {i > 0 ? <Btn kind="sec" onClick={() => setI(i - 1)}>‹ আগের</Btn> : <Btn kind="sec" onClick={onClose}>এখনই শুরু</Btn>}
          <Btn onClick={() => (last ? onClose() : setI(i + 1))}>{last ? "বুঝেছি, শুরু করি" : "পরের ধাপ ›"}</Btn>
        </div>
      </div>
    </div>
  );
}
