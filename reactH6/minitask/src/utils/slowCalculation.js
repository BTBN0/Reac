export function slowCalculation(n) {
  // зориуд удаан болгох
  let total = 0;
  for (let i = 0; i < 50_000_000; i++) {
    total += (i % 10) * n;
  }
  return total;
}
