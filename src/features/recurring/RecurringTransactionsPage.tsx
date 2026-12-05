import { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext/useLanguage";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog/ConfirmDialog";
import { Button } from "../../components/ui/Button/Button";
import { Card } from "../../components/ui/Card/Card";
import { useRecurringTransactions } from "../../hooks/data/useRecurringTransactions";
import { useCategories } from "../../hooks/data/useCategories";
import { useWallets } from "../../hooks/data/useWallets";
import { RecurringTransactionModal } from "./modals/RecurringTransactionModal";
import { formatCurrency } from "../../utils/currency/formatCurrency";

export function RecurringTransactionsPage() {
  const { isPersian } = useLanguage();
  const {
    recurringTransactions,
    addRecurringTransaction,
    updateRecurringTransaction,
    deleteRecurringTransaction,
  } = useRecurringTransactions();
  const { categories } = useCategories();
  const { wallets } = useWallets();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const frequencyLabel: Record<string, string> = {
    daily: isPersian ? "روز" : "day",
    weekly: isPersian ? "هفته" : "week",
    monthly: isPersian ? "ماه" : "month",
    yearly: isPersian ? "سال" : "year",
  };

  return (
    <div className="page-stack recurring-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{isPersian ? "مدیریت پرداخت‌های منظم" : "AUTOMATE YOUR ROUTINE"}</p>
          <h1>{isPersian ? "تراکنش‌های تکرارشونده" : "Recurring"}</h1>
          <p className="muted">
            {isPersian ? "اشتراک‌ها و درآمدهای منظم را پیگیری کنید." : "Keep track of subscriptions and regular income."}
          </p>
        </div>
        <div className="heading-actions">
          <Button onClick={() => setOpen(true)}>
            ＋ {isPersian ? "افزودن برنامه" : "Add schedule"}
          </Button>
        </div>
      </div>

      {recurringTransactions.length === 0 ? (
        <div className="empty-state">
          <strong>{isPersian ? "برنامهٔ تکرارشونده‌ای وجود ندارد" : "No recurring schedules"}</strong>
          <p>
            {isPersian
              ? "اشتراک، اجاره یا درآمد منظم را برای پیگیری اضافه کنید."
              : "Add a subscription, rent or regular income to keep it on your radar."}
          </p>
        </div>
      ) : (
        <div className="recurring-list">
          {recurringTransactions.map((item) => {
            const walletName = wallets.find((wallet) => wallet.id === item.walletId)?.name
              ?? (isPersian ? "کیف پول" : "Wallet");
            const categoryName = categories.find((category) => category.id === item.categoryId)?.name
              ?? (isPersian ? "دسته‌بندی" : "Category");
            const frequency = frequencyLabel[item.frequency] ?? item.frequency;
            const schedule = isPersian
              ? `هر ${item.interval > 1 ? `${item.interval} ` : ""}${frequency} · شروع از ${item.startDate}${item.endDate ? ` · پایان ${item.endDate}` : ""}`
              : `Every ${item.interval > 1 ? `${item.interval} ` : ""}${frequency} · Starts ${item.startDate}${item.endDate ? ` · Ends ${item.endDate}` : ""}`;

            return (
              <Card className="recurring-card" key={item.id}>
                <div className="recurring-cell recurring-account">
                  <span>{isPersian ? "حساب" : "Account"}</span>
                  <strong>{walletName}</strong>
                </div>
                <div className="recurring-cell recurring-category">
                  <span>{isPersian ? "دسته‌بندی" : "Category"}</span>
                  <strong>{categoryName}</strong>
                </div>
                <div className="recurring-cell recurring-name">
                  <span>{isPersian ? "عنوان" : "Name"}</span>
                  <strong>{item.title}</strong>
                </div>
                <div className="recurring-cell recurring-schedule">
                  <span>{isPersian ? "زمان‌بندی" : "Schedule"}</span>
                  <strong>{schedule}</strong>
                </div>
                <div className="recurring-cell recurring-value">
                  <span>{isPersian ? "مبلغ" : "Amount"}</span>
                  <strong className={item.type === "income" ? "positive" : "negative"}>
                    {item.type === "income" ? "+" : "−"}{formatCurrency(item.amount)}
                  </strong>
                </div>

                <div className="recurring-status">
                  <span className={item.isActive ? "active-status" : "paused-status"}>
                    {item.isActive
                      ? (isPersian ? "فعال" : "Active")
                      : (isPersian ? "غیرفعال" : "Inactive")}
                  </span>
                </div>

                <div className="recurring-actions">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => updateRecurringTransaction({ ...item, isActive: !item.isActive })}
                  >
                    {item.isActive
                      ? (isPersian ? "توقف" : "Pause")
                      : (isPersian ? "ادامه" : "Resume")}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setDeleteId(item.id)}>
                    {isPersian ? "حذف" : "Delete"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Card className="notice-card">
        <strong>{isPersian ? "برنامه‌های تکرارشونده چگونه کار می‌کنند" : "How recurring schedules work"}</strong>
        <p className="muted">
          {isPersian
            ? "این موارد فقط برنامه هستند و هنوز به‌صورت خودکار تراکنش ایجاد نمی‌کنند؛ بنابراین پرداختی بدون اطلاع شما تکرار نمی‌شود. ثبت خودکار و پیگیری موارد انجام‌نشده را می‌توان در آینده اضافه کرد."
            : "These entries are schedules only. They do not automatically create transactions yet, so the app will never silently duplicate a payment. Automatic posting and missed-occurrence tracking can be added as a separate scheduler."}
        </p>
      </Card>

      <RecurringTransactionModal open={open} onClose={() => setOpen(false)} onSave={addRecurringTransaction} />
      <ConfirmDialog
        open={!!deleteId}
        title={isPersian ? "حذف مورد" : "Delete item"}
        description={isPersian ? "این برنامهٔ تکرارشونده حذف شود؟" : "Delete this recurring schedule?"}
        confirmLabel={isPersian ? "حذف" : "Delete"}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) deleteRecurringTransaction(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
