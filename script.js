const KEY = "expenses-v1";
const COLORS = ["#0f766e", "#2563eb", "#d97706", "#9333ea", "#dc2626", "#0891b2", "#65a30d"];
const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

let expenses = [];
try { expenses = JSON.parse(localStorage.getItem(KEY)) || []; } catch { expenses = []; }
let chart;

$("date").valueAsDate = new Date();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(expenses)); } catch {}
}

function render() {
  const month = new Date().toISOString().slice(0, 7);
  const sum = (list) => list.reduce((t, e) => t + e.amount, 0);
  $("allTotal").textContent = money(sum(expenses));
  $("monthTotal").textContent = money(sum(expenses.filter((e) => e.date.startsWith(month))));

  // history list (newest first)
  const list = $("list");
  list.innerHTML = "";
  [...expenses].sort((a, b) => b.date.localeCompare(a.date)).forEach((e) => {
    const li = document.createElement("li");
    li.innerHTML = `<div class="info"><b></b><small></small></div><span class="amt"></span><button aria-label="Delete expense">Delete</button>`;
    li.querySelector("b").textContent = e.desc;
    li.querySelector("small").textContent = `${e.category} • ${e.date}`;
    li.querySelector(".amt").textContent = money(e.amount);
    li.querySelector("button").onclick = () => {
      expenses = expenses.filter((x) => x.id !== e.id);
      save(); render();
    };
    list.appendChild(li);
  });
  $("listEmpty").hidden = expenses.length > 0;
  $("clear").hidden = expenses.length === 0;

  // chart
  const byCat = {};
  expenses.forEach((e) => (byCat[e.category] = (byCat[e.category] || 0) + e.amount));
  const labels = Object.keys(byCat);
  $("chartEmpty").hidden = labels.length > 0;
  $("chart").parentElement.hidden = labels.length === 0;
  if (chart) chart.destroy();
  if (labels.length) {
    chart = new Chart($("chart"), {
      type: "doughnut",
      data: { labels, datasets: [{ data: labels.map((l) => byCat[l]), backgroundColor: COLORS }] },
      options: { plugins: { legend: { position: "bottom" } } },
    });
  }
}

$("form").addEventListener("submit", (ev) => {
  ev.preventDefault();
  expenses.push({
    id: Date.now(),
    desc: $("desc").value.trim(),
    amount: parseFloat($("amount").value),
    category: $("category").value,
    date: $("date").value,
  });
  save(); render();
  $("desc").value = ""; $("amount").value = ""; $("desc").focus();
});

$("clear").onclick = () => {
  if (confirm("Delete all expenses? This can't be undone.")) { expenses = []; save(); render(); }
};

render();
