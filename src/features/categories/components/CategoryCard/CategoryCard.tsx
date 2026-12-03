import type { Category } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { Button } from "../../../../components/ui/Button/Button";
import styles from "./CategoryCard.module.css";

interface CategoryCardProps {
  category: Category;
  onEdit: () => void;
  onDelete: () => void;
}

export function CategoryCard({ category, onEdit, onDelete }: CategoryCardProps) {
  return (
    <Card className={styles.card}>
      <span className={styles.icon} style={{ color: category.color }}>
        {category.icon}
      </span>
      <div className={styles.info}>
        <strong>{category.name}</strong>
        <small>{category.type}{category.isDefault ? " · Default" : ""}</small>
      </div>
      <div className={styles.actions}>
        <Button size="sm" variant="ghost" onClick={onEdit}>Edit</Button>
        {!category.isDefault && (
          <Button size="sm" variant="ghost" onClick={onDelete}>Delete</Button>
        )}
      </div>
    </Card>
  );
}
