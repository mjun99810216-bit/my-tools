render
const client = window.supabase.createClient(
  "https://fnavpmixkjznwxucvsay.supabase.co",
  "sb_publishable_vJxV8OetagMYfdlyZ6kyKQ_An4d7WNB"
);

const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
dateInput.value = new Date().toISOString().slice(0, 10);
const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filterCategory");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");

let expenses = [];

async function loadExpenses() {
  const { data, error } = await client
    .from("expenses")
    .select("*")
    .order("date", { ascending: false });
  if (error) {
    alert("读取失败：" + error.message);
    return;
  }
  expenses = data.map(function (e) {
    return { id: e.id, name: e.name, amount: Number(e.amount), category: e.category, date: e.date };
  });
  render();
}

function render() {
  list.innerHTML = "";
  const total = totalAmount(expenses);
  const totals = categoryTotals(expenses);
  const today = new Date().toISOString().slice(0, 10);
  const thisMonth = today.slice(0, 7);
  let todayTotal = 0;
  let monthTotal = 0;
  const keyword = searchInput.value.trim();

  for (const e of expenses) {
    if (e.date === today) todayTotal = todayTotal + e.amount;
    if (e.date && e.date.slice(0, 7) === thisMonth) monthTotal = monthTotal + e.amount;
  }

  for (const e of expenses) {
    if (keyword !== "" && !e.name.includes(keyword)) continue;
    if (filterInput.value !== "" && e.category !== filterInput.value) continue;
    const li = document.createElement("li");
    li.textContent = e.name + " · " + e.category + " · " + e.amount + " 元 ";
    const del = document.createElement("button");
    del.textContent = "删除";
    del.addEventListener("click", async function () {
      const { error } = await client.from("expenses").delete().eq("id", e.id);
      if (error) { alert("删除失败：" + error.message); return; }
      loadExpenses();
    });
    li.appendChild(del);
    const edit = document.createElement("button");
edit.textContent = "编辑";
edit.addEventListener("click", async function () {
  const newName = prompt("名字", e.name);
  if (newName === null) return;
  const newAmount = Number(prompt("金额", e.amount));
  if (newName.trim() === "" || !(newAmount > 0)) {
    alert("名字不能为空，金额要填大于 0 的数字");
    return;
  }
  const { error } = await client.from("expenses")
    .update({ name: newName.trim(), amount: newAmount })
    .eq("id", e.id);
  if (error) { alert("编辑失败：" + error.message); return; }
  loadExpenses();
});
li.appendChild(edit);
    list.appendChild(li);
  }

  totalEl.textContent = total;
  document.getElementById("todayTotal").textContent = todayTotal;
  document.getElementById("monthTotal").textContent = monthTotal;
  const parts = [];
  for (const c in totals) parts.push(c + " " + totals[c] + " 元");
  document.getElementById("stats").textContent = parts.join(" · ");
}

searchInput.addEventListener("input", render);
filterInput.addEventListener("change", render);

document.getElementById("add").addEventListener("click", async function () {
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  if (name === "" || !(amount > 0)) {
    alert("名字不能为空，金额要填大于 0 的数字");
    return;
  }
  const { error } = await client.from("expenses").insert({
    name: name, amount: amount, category: categoryInput.value, date: dateInput.value
  });
  if (error) { alert("保存失败：" + error.message); return; }
  nameInput.value = "";
  amountInput.value = "";
  loadExpenses();
});

async function showApp() {
  const { data } = await client.auth.getSession();
  if (data.session) {
    document.getElementById("authBox").style.display = "none";
    document.getElementById("appBox").style.display = "block";
    loadExpenses();
  }
}

document.getElementById("login").addEventListener("click", async function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) {
    document.getElementById("authStatus").textContent = "登录失败：" + error.message;
    return;
  }
  showApp();
});

showApp();
document.getElementById("logoutBtn").addEventListener("click", async function () {
  await client.auth.signOut();
  location.reload();
});