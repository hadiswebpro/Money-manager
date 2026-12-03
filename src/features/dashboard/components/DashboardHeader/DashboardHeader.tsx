import styles from "./DashboardHeader.module.css";

export function DashboardHeader() {
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>YOUR MONEY, IN FOCUS</p>
        <h1>Dashboard</h1>
        <p className={styles.subtitle}>A clear view of where you stand.</p>
      </div>
      <time className={styles.date}>{today}</time>
    </header>
  );
}
