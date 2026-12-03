import { Card } from "../../components/ui/Card/Card";
import { IncomeExpenseChart } from "../../components/charts/IncomeExpenseChart/IncomeExpenseChart";
import { ExpenseCategoryChart } from "../../components/charts/ExpenseCategoryChart/ExpenseCategoryChart";
import { useTransactions } from "../../hooks/data/useTransactions";
import { useWallets } from "../../hooks/data/useWallets";
import { useCategories } from "../../hooks/data/useCategories";
import { useGoals } from "../../hooks/data/useGoals";
import { useGoalContributions } from "../../hooks/data/useGoalContributions";
import { DashboardHeader } from "./components/DashboardHeader/DashboardHeader";
import { BalanceCard } from "./components/BalanceCard/BalanceCard";
import { SavingsCard } from "./components/SavingsCard/SavingsCard";
import { RecentTransactions } from "./components/RecentTransactions/RecentTransactions";
import { GoalsOverview } from "./components/GoalsOverview/GoalsOverview";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const { transactions } = useTransactions();
  const { wallets } = useWallets();
  const { categories } = useCategories();
  const { goals } = useGoals();
  const { totalsByGoal } = useGoalContributions();

  const income = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const balance = wallets.reduce((sum, wallet) => sum + wallet.openingBalance, 0) + transactions.reduce((sum, item) => {
    const signed = item.type === "income" ? item.amount : -item.amount;
    return sum + signed;
  }, 0);

  return <div className={styles.page}>
    <DashboardHeader />
    <section className={styles.stats} aria-label="Financial summary">
      <BalanceCard balance={balance} walletCount={wallets.length} />
      <Card className={styles.metric}><span>Total income</span><strong className={styles.income}>{income.toLocaleString("en-US")} T</strong><small>All recorded income</small></Card>
      <Card className={styles.metric}><span>Total expenses</span><strong className={styles.expense}>{expenses.toLocaleString("en-US")} T</strong><small>All recorded expenses</small></Card>
      <SavingsCard income={income} expenses={expenses} />
    </section>
    <section className={styles.charts} aria-label="Financial charts">
      <IncomeExpenseChart income={income} expenses={expenses} />
      <ExpenseCategoryChart transactions={transactions} categories={categories} />
    </section>
    <section className={styles.lower}>
      <RecentTransactions transactions={transactions} categories={categories} wallets={wallets} />
      <div className={styles.side}>
        <Card className={styles.walletCard}><header><h2>Your wallets</h2><p>Balances by account</p></header>
          {wallets.length === 0 ? <p className={styles.walletEmpty}>No wallets yet. Create your first wallet to get started.</p> :
            wallets.map((wallet) => <div className={styles.walletLine} key={wallet.id}><span className={styles.walletDot} style={{ background: wallet.color ?? "#831A2E" }} /><span><strong>{wallet.name}</strong><small>{wallet.type}</small></span><b>{wallet.openingBalance.toLocaleString("en-US")} T</b></div>)}
        </Card>
        <GoalsOverview goals={goals} totalsByGoal={totalsByGoal} />
      </div>
    </section>
  </div>;
}
