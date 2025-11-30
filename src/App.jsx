import React, { useState, useEffect } from "react";
import BMICalculator from "./components/BMICalculator";
import History from "./components/History";
import "./App.css";

const STORAGE_KEY = "bmi_history_v1";

export default function App() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch (e) {
      console.error("Не удалось прочитать localStorage:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.error("Не удалось записать в localStorage:", e);
    }
  }, [history]);

  const addRecord = (record) => {
    setHistory((prev) => [record, ...prev].slice(0, 50)); // ограничим историю до 50 элементов
  };

  const removeRecord = (id) => {
    setHistory((prev) => prev.filter((r) => r.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app-container">
      <header>
        <h1>ИМТ - калькулятор</h1>
        <p>Введите вес и рост, чтобы получить индекс массы тела и категорию.</p>
      </header>

      <main>
        <BMICalculator onSave={addRecord} />
        <History records={history} onRemove={removeRecord} onClear={clearHistory} />
      </main>
    </div>
  );
}