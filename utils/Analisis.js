function calculateWeightedEfficiency(sorted, missed, satisfaction, loadLevel) {
  const total = sorted + missed;
  const accuracy = total > 0 ? (sorted / total) * 100 : 0;
  const normalizedLoad = Math.min((loadLevel / 8) * 100, 100);

  const score = (satisfaction * 0.40) + (accuracy * 0.35) + (normalizedLoad * 0.25);
  return parseFloat(score.toFixed(2));
}

function calculateMovingAverage(values, period = 3) {
  if (values.length === 0) return 0;
  const slice = values.slice(-period);
  const sum = slice.reduce((acc, val) => acc + val, 0);
  return parseFloat((sum / slice.length).toFixed(2));
}

module.exports = { calculateWeightedEfficiency, calculateMovingAverage };