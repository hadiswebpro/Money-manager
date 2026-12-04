import { createContext } from "react";
export type Language = "en" | "fa";
export interface LanguageContextValue { language: Language; setLanguage: (language: Language) => void; isPersian: boolean; }
export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);
