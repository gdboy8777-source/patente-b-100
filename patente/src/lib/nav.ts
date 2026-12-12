export type ViewId = "oggi" | "piano" | "segnali" | "quiz" | "vocab" | "car" | "sim" | "mind" | "lezioni" | "altro";
export const nav: { params: Record<string, any> } = { params: {} };
export type Go = (v: ViewId, params?: Record<string, any>) => void;
