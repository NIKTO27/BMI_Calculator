import React from "react";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}

export default function History({ records = [], onRemove, onClear }) {
  return (
    <section className="card">
      <h2>История</h2>
      {records.length === 0 ? (
        <p>История пуста - сделайте первый расчёт.</p>
      ) : (
        <>
          <ul className="history-list">
            {records.map((r) => (
              <li key={r.id}>
                <div>
                  <div className="meta">
                    <strong>{r.bmi.toFixed(2)}</strong> - {r.category}
                  </div>
                  <div className="details">
                    {r.weight} кг · {r.height} см · <small>{formatDate(r.createdAt)}</small>
                  </div>
                </div>
                <div>
                  <button className="danger" onClick={() => onRemove && onRemove(r.id)}>Удалить</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="controls">
            <button className="secondary" onClick={() => onClear && onClear()}>Очистить историю</button>
          </div>
        </>
      )}
    </section>
  );
}