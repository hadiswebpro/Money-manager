import type { Wallet } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { Button } from "../../../../components/ui/Button/Button";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./WalletCard.module.css";

export interface WalletWithBalance extends Wallet {
  balance: number;
}

interface WalletCardProps {
  wallet: WalletWithBalance;
  onEdit: () => void;
  onDelete: () => void;
}

export function WalletCard({ wallet, onEdit, onDelete }: WalletCardProps) {
  return (
    <Card className={styles.card}>
      <div className={styles.top}>
        <span className={styles.dot} style={{ background: wallet.color || "#831a2e" }} />
        <span className={styles.caption}>{wallet.type}</span>
      </div>
      <h2 className={styles.name}>{wallet.name}</h2>
      <strong className={styles.balance}>{formatCurrency(wallet.balance)}</strong>
      <small className={styles.caption}>Current balance</small>
      <span className={styles.opening}>
        Opening balance · {formatCurrency(wallet.openingBalance)}
      </span>
      <div className={styles.actions}>
        <Button variant="ghost" size="sm" onClick={onEdit}>Edit</Button>
        <Button variant="ghost" size="sm" onClick={onDelete}>Delete</Button>
      </div>
    </Card>
  );
}
