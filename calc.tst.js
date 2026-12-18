const { totalAmount, categoryTotals } = require("./calc.js");

const data = [
  { name: "午饭", amount: 25, category: "吃饭" },
  { name: "地铁", amount: 6, category: "交通" },
  { name: "咖啡", amount: 18.5, category: "吃饭" },
];

console.assert(totalAmount(data) === 49.5, "总计不对");
console.assert(categoryTotals(data)["吃饭"] === 43.5, "分类统计不对");
console.log("全部测试通过");