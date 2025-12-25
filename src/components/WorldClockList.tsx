import React from "react";
import WorldClockItem from "./WorldClockItem";
import type { ClockItem } from "../types";
import styles from "./WorldClockList.module.css";

interface WorldClockListProps {
  clocks: ClockItem[];
  onRemove: (id: string) => void;
}

const WorldClockList: React.FC<WorldClockListProps> = ({
  clocks,
  onRemove,
}) => {
  if (clocks.length === 0) {
    return (
      <div className={styles.emptyState}>
        Нет добавленных часов. Добавьте город выше.
      </div>
    );
  }

  return (
    <div>
      {clocks.map((clock) => (
        <WorldClockItem key={clock.id} clock={clock} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default WorldClockList;
