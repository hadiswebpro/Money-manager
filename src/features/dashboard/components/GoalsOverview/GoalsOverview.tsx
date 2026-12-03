import type { Goal } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./GoalsOverview.module.css";

interface GoalsOverviewProps { goals: Goal[]; totalsByGoal: Record<string, number>; }

export function GoalsOverview({ goals, totalsByGoal }: GoalsOverviewProps) {
  const activeGoals = goals.filter((goal) => goal.status === "active").slice(0, 4);
  return <Card className={styles.card}>
    <header className={styles.heading}><div><h2>Goal progress</h2><p>Your savings milestones</p></div><span>{activeGoals.length} active</span></header>
    {activeGoals.length === 0 ? <p className={styles.empty}>No active goals yet.</p> :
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
