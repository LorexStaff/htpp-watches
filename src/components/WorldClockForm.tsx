import React, { useState } from "react";
import type { ClockItem } from "../types";
import styles from "./WorldClockForm.module.css";

interface WorldClockFormProps {
  onAddClock: (clock: ClockItem) => void;
}

const WorldClockForm: React.FC<WorldClockFormProps> = ({ onAddClock }) => {
  const [city, setCity] = useState("");
  const [timezoneOffset, setTimezoneOffset] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const offset = Number(timezoneOffset);
    if (!city.trim()) {
      alert("Пожалуйста, введите название города.");
      return;
    }
    if (isNaN(offset) || !isFinite(offset)) {
      alert("Смещение должно быть числом (например: 3, -5, 5.5).");
      return;
    }

    const newClock: ClockItem = {
      id: crypto.randomUUID(),
      city: city.trim(),
      timezoneOffset: offset,
    };

    onAddClock(newClock);
    setCity("");
    setTimezoneOffset("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Город (например: Москва)"
          className={styles.input}
        />
        <input
          type="text"
          value={timezoneOffset}
          onChange={(e) => setTimezoneOffset(e.target.value)}
          placeholder="Смещение UTC (например: 3)"
          className={`${styles.input} ${styles.inputTimezone}`}
        />
        <button type="submit" className={styles.addButton}>
          Добавить
        </button>
      </div>
    </form>
  );
};

export default WorldClockForm;
