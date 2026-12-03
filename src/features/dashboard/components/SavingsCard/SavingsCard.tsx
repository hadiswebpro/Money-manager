import { Card } from "../../../../components/ui/Card/Card";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./SavingsCard.module.css";

interface SavingsCardProps { income: number; expenses: number; }

export function SavingsCard({ income, expenses }: SavingsCardProps) {
  const savings = income - expenses;
  const rate = income > 0 ? Math.round((savings / income) * 100) : 0;
  return <Card className={styles.card}><span className={styles.label}>Net savings</span><strong className={styles.amount}>{formatCurrency(savings)}</strong><span className={styles.caption}>{income > 0 ? `${rate}% of recorded income` : "No income recorded yet"}</span></Card>;
}
