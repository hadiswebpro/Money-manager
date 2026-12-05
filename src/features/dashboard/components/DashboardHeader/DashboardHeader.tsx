import styles from "./DashboardHeader.module.css";
import { useLanguage } from "../../../../contexts/LanguageContext/useLanguage";

export function DashboardHeader() {\n  const { isPersian } = useLanguage();
  const today = new Intl.DateTimeFormat(isPersian ? "fa-IR-u-ca-persian" : "en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>{isPersian ? "تمرکز بر وضعیت مالی شما" : "YOUR MONEY, IN FOCUS"}</p>
        <h1>{isPersian ? "داشبورد" : "Dashboard"}</h1>
        <p className={styles.subtitle}>{isPersian ? "نمایی روشن از وضعیت مالی شما." : "A clear view of where you stand."}</p>
      </div>
      <time className={styles.date}>{today}</time>
    </header>
  );
}
