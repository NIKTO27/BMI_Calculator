export function calculateBMI(weightKg, heightCm) {
  const h = heightCm / 100.0;
  if (h <= 0) return 0;
  const bmi = weightKg / (h * h);
  return Number.isFinite(bmi) ? Math.round(bmi * 100) / 100 : 0;
}

export function bmiCategory(bmi) {
  if (bmi === 0) return "Неизвестно";
  if (bmi < 18.5) return "Недостаточный вес";
  if (bmi < 25) return "Нормальный";
  if (bmi < 30) return "Избыточный вес";
  return "Ожирение";
}