import React, { useState, useEffect } from "react";
import type { ClockItem } from "../types";
import styles from "./WorldClockItem.module.css";

interface WorldClockItemProps {
  clock: ClockItem;
  onRemove: (id: string) => void;
}

const WorldClockItem: React.FC<WorldClockItemProps> = ({ clock, onRemove }) => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60_000;
      const cityTime = new Date(utc + clock.timezoneOffset * 3_600_000);
      setTime(cityTime);
    };

    updateClock();
    const intervalId = setInterval(updateClock, 1000);

    return () => clearInterval(intervalId);
  }, [clock.timezoneOffset]);

  const formattedTime = time.toLocaleTimeString("ru-RU", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className={styles.clockCard}>
      <div className={styles.clockInfo}>
        <div className={styles.cityName}>{clock.city}</div>
        <div className={styles.timeDisplay}>{formattedTime}</div>
        <small className={styles.timezoneOffset}>
          UTC{clock.timezoneOffset >= 0 ? "+" : ""}
          {clock.timezoneOffset}
        </small>
      </div>
      <button
        onClick={() => onRemove(clock.id)}
        aria-label={`Удалить часы для ${clock.city}`}
        className={styles.removeButton}
      >
        &times;
      </button>
    </div>
  );
};

export default WorldClockItem;
