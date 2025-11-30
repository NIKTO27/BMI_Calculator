import React, { useState } from "react";
import { calculateBMI, bmiCategory } from "../util";

export default function BMICalculator({ onSave }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const validate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (Number.isNaN(w) || Number.isNaN(h)) return "Вес и рост должны быть числами";
    if (w <= 0 || w > 500) return "Вес должен быть в диапазоне 1–500 кг";
    if (h <= 0 || h > 300) return "Рост должен быть в диапазоне 30–300 см";
    return "";
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const vErr = validate();
    if (vErr) {
      setError(vErr);
      setResult(null);
      return;
    }
    setError("");
    const bmi = calculateBMI(parseFloat(weight), parseFloat(height));
    const category = bmiCategory(bmi);
    const record = {
      id: Date.now().toString(),
      weight: parseFloat(weight),
      height: parseFloat(height),
      bmi,
      category,
      createdAt: new Date().toISOString(),
    };
    setResult(record);
    if (typeof onSave === "function") onSave(record);
  };

  const onClear = () => {
    setWeight("");
    setHeight("");
    setResult(null);
    setError("");
  };

  return (
    <section className="card">
      <h2>Калькулятор ИМТ</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Вес (кг)
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            step="0.1"
            min="0"
            placeholder="напр., 70"
            required
          />
        </label>
        <label>
          Рост (см)
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            step="0.1"
            min="0"
            placeholder="напр., 175"
            required
          />
        </label>

        <div className="controls">
          <button type="submit">Рассчитать</button>
          <button type="button" className="secondary" onClick={onClear}>Очистить</button>
        </div>

        {error && <div className="error">{error}</div>}

        {result && (
          <div className="result">
            <strong>ИМТ:</strong> {result.bmi.toFixed(2)} - <em>{result.category}</em>
          </div>
        )}
      </form>
    </section>
  );
}