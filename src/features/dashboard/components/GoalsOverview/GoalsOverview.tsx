import type { Goal } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./GoalsOverview.module.css";
import { useLanguage } from "../../../../contexts/LanguageContext/useLanguage";

interface GoalsOverviewProps { goals: Goal[]; totalsByGoal: Record<string, number>; }

export function GoalsOverview({ goals, totalsByGoal }: GoalsOverviewProps) {\n  const { isPersian } = useLanguage();
  const activeGoals = goals.filter((goal) => goal.status === "active").slice(0, 4);
  return <Card className={styles.card}>
    <header className={styles.heading}><div><h2>{isPersian ? "پیشرفت هدف‌ها" : "Goal progress"}</h2><p>{isPersian ? "مراحل پیشرفت پس‌انداز شما" : "Your savings milestones"}</p></div><span>{activeGoals.length} {isPersian ? "فعال" : "active"}</span></header>
    {activeGoals.length === 0 ? <p className={styles.empty}>{isPersian ? "هنوز هدف فعالی ندارید." : "No active goals yet."}</p> :
      <ul className={styles.list}>{activeGoals.map((goal) => {
        const saved = totalsByGoal[goal.id] ?? 0;
        const progress = Math.min(100, (saved / Math.max(1, goal.targetAmount)) * 100);
        return <li className={styles.item} key={goal.id}>
          <div className={styles.meta}><strong>{goal.name}</strong><b>{Math.round(progress)}%</b></div>
          <p>{formatCurrency(saved)} of {formatCurrency(goal.targetAmount)}</p>
          <div className={styles.track} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }} /></div>
        </li>;
      })}</ul>}
  </Card>;
}
