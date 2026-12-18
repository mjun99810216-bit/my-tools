function totalAmount(expenses) {
  let total = 0;
  for (const e of expenses) {
    total = total + e.amount;
  }
  return Math.round(total * 100) / 100;
}

function categoryTotals(expenses) {
  const totals = {};
  for (const e of expenses) {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  }
  return totals;
}

if (typeof module !== "undefined") {
  module.exports = { totalAmount, categoryTotals };
}
