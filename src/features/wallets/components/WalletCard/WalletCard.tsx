import type { Wallet } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { Button } from "../../../../components/ui/Button/Button";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./WalletCard.module.css";
import { useLanguage } from "../../../../contexts/LanguageContext/useLanguage";

export interface WalletWithBalance extends Wallet {
  balance: number;
}

interface WalletCardProps {
  wallet: WalletWithBalance;
  onEdit: () => void;
  onDelete: () => void;
}

export function WalletCard({ wallet, onEdit, onDelete }: WalletCardProps) {
  const { isPersian } = useLanguage();
  return (
    <Card className={styles.card}>
      <div className={styles.top}>
        <span className={styles.dot} style={{ background: wallet.color || "#831a2e" }} />
        <span className={styles.caption}>{isPersian ? ({bank:"بانکی",cash:"نقدی",card:"کارت",savings:"پس‌انداز",other:"سایر"} as Record<string,string>)[wallet.type] ?? wallet.type : wallet.type}</span>
      </div>
      <h2 className={styles.name}>{wallet.name}</h2>
      <strong className={styles.balance}>{formatCurrency(wallet.balance)}</strong>
      <small className={styles.caption}>{isPersian ? "موجودی فعلی" : "Current balance"}</small>
      <span className={styles.opening}>
        {isPersian ? "موجودی اولیه · " : "Opening balance · "}{formatCurrency(wallet.openingBalance)}
      </span>
      <div className={styles.actions}>
        <Button variant="ghost" size="sm" onClick={onEdit}>{isPersian ? "ویرایش" : "Edit"}</Button>
        <Button variant="ghost" size="sm" onClick={onDelete}>{isPersian ? "حذف" : "Delete"}</Button>
      </div>
    </Card>
  );
}
