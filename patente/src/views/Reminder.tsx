// Promemoria di studio: orario + notifica locale (Notification API), tutto offline.
import { useEffect, useState } from "react";
import { answeredToday, setUI, useStore } from "../lib/store";
import { Btn, Card, Label, Note, Back } from "../lib/ui";
import type { Go } from "../lib/nav";

const KEY = "patenteB_promemoria"; // ultimo giorno in cui la notifica è partita

export default function Reminder({ go }: { go: Go }) {
  const s = useStore();
  const [perm, setPerm] = useState<string>(
    typeof Notification !== "undefined" ? Notification.permission : "assente"
  );
  const [sent, setSent] = useState<string>(() => { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } });
  const [now, setNow] = useState(() => new Date());

  // controllo ogni 30 s: se l'ora scelta è passata e oggi non ho ancora studiato, avviso (una volta al giorno)
  useEffect(() => {
    const t = setInterval(() => {
      setNow(new Date());
      const a = s.ui.alert;
      if (!a || !s.ui.alert) return;
      const [h, m] = a.split(":").map(Number);
      const d = new Date();
      const due = d.getHours() * 60 + d.getMinutes() >= h * 60 + m;
      const today = d.toISOString().slice(0, 10);
      if (!due || sent === today || answeredToday(s) > 0) return;
      try { localStorage.setItem(KEY, today); } catch { /* quota */ }
      setSent(today);
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        new Notification("Patente B · সময় হয়েছে", { body: "আজ এখনো কোনো প্রশ্ন দাওনি — ১০টা প্রশ্ন, ২ মিনিট।" });
      }
    }, 30000);
    return () => clearInterval(t);
  }, [s, sent]);

  const ask = async () => {
    if (typeof Notification === "undefined") return;
    const r = await Notification.requestPermission();
    setPerm(r);
  };

  const presets = ["07:30", "13:00", "18:30", "21:00"];
  const on = !!s.ui.alert;

  return (
    <div className="space-y-3">
      <Back onClick={() => go("piu")}>আরও</Back>
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 py-4 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD60A]" /> Promemoria · রিমাইন্ডার
          </div>
          <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Ricordami di studiare</h1>
          <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">রোজ একই সময়ে মনে করিয়ে দেবে — ইন্টারনেট ছাড়াই</p>
        </div>
      </Card>

      <Card>
        <Label it="Orario del promemoria" bn="সময় বেছে নাও" right={<span className="text-[11px] text-[#A1A1A6] tnum">{now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}</span>} />
        <div className="grid grid-cols-2 gap-2 mt-2">
          {presets.map((p) => (
            <button key={p} onClick={() => setUI({ alert: on && s.ui.alert === p ? "" : p })}
              className={`press min-h-[48px] rounded-[13px] border text-[15px] font-bold tnum ${s.ui.alert === p ? "bg-[#0A84FF] border-[#0A84FF] text-white" : "bg-white border-[#E5E5EA] text-[#1C1C1E]"}`}>
              {p}
            </button>
          ))}
        </div>
        <label className="block text-[12px] font-semibold text-[#8E8E93] mt-2">Altro orario · অন্য সময়
          <input type="time" value={s.ui.alert} onChange={(e) => setUI({ alert: e.target.value })}
            className="mt-1 w-full min-h-[46px] rounded-[12px] border border-[#E5E5EA] px-3 text-[15px] tnum" />
        </label>
        <div className="flex gap-2 mt-2">
          <Btn className="flex-1" onClick={() => setUI({ alert: "" })}>Spegni · বন্ধ</Btn>
          <Btn kind="sec" className="flex-1" onClick={ask}>
            {perm === "granted" ? "Notifiche ✓" : perm === "denied" ? "Notifiche ✗" : "Attiva notifiche"}
          </Btn>
        </div>
        {perm === "denied" && <Note>ব্রাউজারে নোটিফিকেশন ব্লক করা আছে — খুলে দিলে সময়মতো মনে করাবে। অ্যাপ খোলা থাকলে ভেতরেও দেখাবে।</Note>}
        {perm === "assente" && <Note>এই ব্রাউজার নোটিফিকেশন সাপোর্ট করে না — তবু অ্যাপ খোলা থাকলে ভেতরের বার্তা দেখাবে।</Note>}
        {on && <Note>প্রতিদিন <b className="tnum">{s.ui.alert}</b>-এ একবার জানাবে, যদি সেদিন এখনো কোনো প্রশ্ন না দেওয়া থাকে।</Note>}
      </Card>

      <Card>
        <Label it="Oggi" bn="আজকের হিসাব" />
        <div className="mt-1 flex items-center gap-3">
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[26px] font-extrabold tnum text-[#0A84FF]">{answeredToday(s)}</div>
          <div className="text-[12px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">আজকের উত্তর{sent ? ` · আজকের রিমাইন্ডার পাঠানো হয়েছে (${sent})` : ""}</div>
        </div>
        <Btn className="mt-2 w-full" onClick={() => go("gov", { n: 10 })}>১০ প্রশ্ন দিয়ে শুরু</Btn>
      </Card>
    </div>
  );
}
