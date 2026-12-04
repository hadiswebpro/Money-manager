import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./LanguageContext";
const KEY = "moneta.language.v1";
function getInitialLanguage(): Language { try { return window.localStorage.getItem(KEY) === "fa" ? "fa" : "en"; } catch { return "en"; } }
export function LanguageProvider({ children }: { children: ReactNode }) {
 const [language,setLanguage]=useState<Language>(getInitialLanguage);
 useEffect(()=>{const root=document.documentElement;root.lang=language==="fa"?"fa":"en";root.dir=language==="fa"?"rtl":"ltr";root.dataset.language=language;try{window.localStorage.setItem(KEY,language);}catch(error){console.error("Could not save language preference",error);}},[language]);
 const value=useMemo(()=>({language,setLanguage,isPersian:language==="fa"}),[language]);
 return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
