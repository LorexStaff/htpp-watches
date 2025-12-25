import React, { useState } from "react";
import "./App.css";
import WorldClockForm from "./components/WorldClockForm";
import WorldClockList from "./components/WorldClockList";
import type { ClockItem } from "./types";

const App: React.FC = () => {
  const [clocks, setClocks] = useState<ClockItem[]>([]);

  const handleAddClock = (clock: ClockItem) => {
    setClocks((prev) => [...prev, clock]);
  };

  const handleRemoveClock = (id: string) => {
    setClocks((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="world-clocks-container">
      <h1 className="world-clocks-title">🌐 Мировые часы</h1>

      <WorldClockForm onAddClock={handleAddClock} />

      <WorldClockList clocks={clocks} onRemove={handleRemoveClock} />

      {clocks.length === 0 && (
        <>
          <div className="clock-examples">
            <p>
              <strong>Примеры:</strong>
            </p>
            <ul style={{ paddingLeft: "1.25rem", margin: "0.5rem 0" }}>
              <li>
                Москва — <code>+3</code>
              </li>
              <li>
                Лондон — <code>+0</code>
              </li>
              <li>
                Нью-Йорк — <code>-5</code>
              </li>
              <li>
                Токио — <code>+9</code>
              </li>
              <li>
                Дели — <code>+5.5</code>
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
