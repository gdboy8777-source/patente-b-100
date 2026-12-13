export type ViewId =
  | "oggi"      // শুরু / আজ
  | "impara"    // শেখা / পাঠ
  | "segnali"   // সাইন ও ছবি
  | "gov"       // সরকারি Quiz
  | "pratica"   // প্র্যাকটিক্যাল
  | "piu"       // আরও
  // viste interne (aperte da «আরও»)
  | "nuovo" | "trappole" | "maestro" | "piano" | "quiz" | "vocab" | "car" | "sim" | "mind" | "lezioni" | "altro" | "stat" | "promemoria" | "incroci" | "esame" | "lezione";
export const nav: { params: Record<string, any> } = { params: {} };
export type Go = (v: ViewId, params?: Record<string, any>) => void;
