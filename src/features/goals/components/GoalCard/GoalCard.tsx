import type { Goal } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { Button } from "../../../../components/ui/Button/Button";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";

export function GoalCard({
  goal,
  saved,
  isPersian,
  onEdit,
  onDelete,
  onContribute,
}: {
  goal: Goal;
  saved: number;
  isPersian: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onContribute: () => void;
}) {
  const percent = Math.min(100, (saved / Math.max(1, goal.targetAmount)) * 100);

  return (
    <Card className="goal-card">
      <p className="eyebrow">{isPersian ? "هدف پس‌انداز" : "SAVINGS GOAL"}</p>
      <h2>{goal.name}</h2>
      <strong>{formatCurrency(saved)}</strong>
      <p className="muted">
        {isPersian ? "از" : "of"} {formatCurrency(goal.targetAmount)}
      </p>
      <div className="progress-track">
        <span style={{ width: percent + "%" }} />
      </div>
      {goal.targetDate && (
        <p className="muted">
          {isPersian ? "تاریخ هدف ·" : "Target date ·"} {goal.targetDate}
        </p>
      )}
      <div className="card-actions">
        <Button variant="secondary" size="sm" onClick={onContribute}>
          ＋ {isPersian ? "افزودن پول" : "Add money"}
        </Button>
        <Button variant="ghost" size="sm" onClick={onEdit}>
          {isPersian ? "ویرایش" : "Edit"}
        </Button>
        <Button variant="ghost" size="sm" onClick={onDelete}>
          {isPersian ? "حذف" : "Delete"}
        </Button>
      </div>
    </Card>
  );
}
