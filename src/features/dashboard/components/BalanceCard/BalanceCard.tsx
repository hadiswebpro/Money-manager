import { Card } from "../../../../components/ui/Card/Card";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./BalanceCard.module.css";

interface BalanceCardProps {
  balance: number;
  walletCount: number;
}

export function BalanceCard({ balance, walletCount }: BalanceCardProps) {
  return (
    <Card className={styles.card}>
      <div className={styles.topline}><span className={styles.label}>Total balance</span><span className={styles.icon} aria-hidden="true">◈</span></div>
      <strong className={styles.amount}>{formatCurrency(balance)}</strong>
      <span className={styles.caption}>Across {walletCount} {walletCount === 1 ? "wallet" : "wallets"}</span>
    </Card>
  );
}
