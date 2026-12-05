import { useContext, useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext/useLanguage";
import type { ChangeEvent } from "react";
import { Card } from "../../components/ui/Card/Card";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog/ConfirmDialog";
import { Button } from "../../components/ui/Button/Button";
import { ThemeContext } from "../../contexts/ThemeContext/ThemeContext";
import type { AppDataState } from "../../contexts/DataContext/types";
import { useAppData } from "../../hooks/data/useAppData";
import styles from "./SettingsPage.module.css";

export function SettingsPage() {
  const themeContext = useContext(ThemeContext);
  const { state, dispatch } = useAppData();
  const { language, setLanguage, isPersian } = useLanguage();
  const [dialog, setDialog] = useState<{title:string;description:string;confirmLabel:string;onConfirm:()=>void}|null>(null);

  if (!themeContext) {
    throw new Error("SettingsPage must be used inside ThemeProvider");
  }

  const { theme, toggleTheme } = themeContext;

  function backup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "moneta-backup.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function restore(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid backup");
        }

        const candidate = parsed as Partial<AppDataState>;
        const keys: (keyof AppDataState)[] = [
          "transactions",
          "wallets",
          "categories",
          "transfers",
          "budgets",
          "goals",
          "goalContributions",
          "recurringTransactions",
        ];

        if (keys.some((key) => !Array.isArray(candidate[key]))) {
          throw new Error("Invalid backup");
        }

         setDialog({title:isPersian?"بازیابی نسخهٔ پشتیبان":"Restore backup",description:isPersian?"با بازیابی این فایل، اطلاعات فعلی جایگزین می‌شوند. ادامه می‌دهید؟":"Restore this backup? Current local data will be replaced.",confirmLabel:isPersian?"بازیابی":"Restore",onConfirm:()=>{dispatch({type:"app/restore",payload:candidate as AppDataState});setDialog(null);}});
      } catch {
        setDialog({title:isPersian?"فایل نامعتبر":"Invalid backup",description:isPersian?"این فایل نسخهٔ پشتیبان معتبر نیست.":"This backup file is invalid.",confirmLabel:isPersian?"متوجه شدم":"Got it",onConfirm:()=>setDialog(null)});
      } finally {
        event.target.value = "";
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>MAKE IT YOURS</p>
          <h1>Settings</h1>
          <p className={styles.muted}>Appearance and data protection.</p>
        </div>
      </header>

      <Card className={styles.panel}>
        <div className={styles.row}>
          <div>
            <h2>{isPersian ? "زبان برنامه" : "App language"}</h2>
            <p className={styles.muted}>{isPersian ? "زبان و چیدمان برنامه را انتخاب کنید." : "Choose the app language and layout."}</p>
          </div>
          <div className={styles.languageSwitch} role="group" aria-label="App language">
            <Button variant={language === "en" ? "primary" : "secondary"} onClick={() => setLanguage("en")}>English</Button>
            <Button variant={language === "fa" ? "primary" : "secondary"} onClick={() => setLanguage("fa")}>فارسی</Button>
          </div>
        </div>
        <p className={styles.muted}>{isPersian ? "تقویم شمسی و واحد پول تومان فعال می‌شود." : "Persian mode uses the Jalali calendar and Toman currency."}</p>
      </Card>

      <Card className={styles.panel}>
        <div className={styles.row}>
          <div>
            <h2>Appearance</h2>
            <p className={styles.muted}>Current theme: {theme}</p>
          </div>
          <Button variant="secondary" onClick={toggleTheme}>
            Switch to {theme === "dark" ? "light" : "dark"} mode
          </Button>
        </div>
      </Card>

      <Card className={styles.panel}>
        <h2>Backup &amp; restore</h2>
        <p className={styles.muted}>
          Your data is stored in this browser. Download a backup before clearing site data.
        </p>
        <div className={`${styles.actions} settings-backup-actions`}>
          <Button onClick={backup}>Download backup</Button>
          <label className={styles.fileLabel}>
            Restore backup
            <input
              className={styles.fileInput}
              type="file"
              accept=".json,application/json"
              onChange={restore}
            />
          </label>
        </div>
      </Card>
      <ConfirmDialog open={!!dialog} title={dialog?.title??""} description={dialog?.description??""} confirmLabel={dialog?.confirmLabel??(isPersian?"تأیید":"Confirm")} onCancel={()=>setDialog(null)} onConfirm={()=>dialog?.onConfirm()}/>
    </div>
  );
}
