let totalSales = 0;
let totalProfit = 0;

// Profit per item
const profitMap = {
  "500": 0.72,
  "1": 1.45, 
  "2": 1.90,
   "3": 2.56, 
   "4": 4.09, 
   "5": 4.75,
  "6": 4.43, 
  "7": 7.01, 
  "8": 4.85, 
  "10": 9.80, 
  "15": 8.15,
  "20": 10.54, 
  "25": 13.60, 
  "30": 12.85, 
  "40": 17.00, 
  "50": 24.68, 
  "100": 36.28
};

// DOM elements
const itemSelect = document.getElementById('itemSelect');
const priceInput = document.getElementById('priceInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const exportBtn = document.getElementById('exportBtn');
const dailyReportBtn = document.getElementById('dailyReportBtn');
const monthlyReportBtn = document.getElementById('monthlyReportBtn');

const salesList = document.getElementById('salesList');
const totalAmountEl = document.getElementById('totalAmount');
const profitAmountEl = document.getElementById('profitAmount');
const reportBox = document.getElementById('reportBox');

// Storage
const STORAGE_KEY = "daily_sales_v2";
let sales = [];

function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    sales = JSON.parse(raw);
    sales.forEach(s => addSaleToUI(s));
    updateTotals();
  }
}
loadFromStorage();

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
}

function updateTotals() {
  totalSales = sales.reduce((sum, s) => sum + s.price, 0);
  totalProfit = sales.reduce((sum, s) => sum + s.profit, 0);

  totalAmountEl.textContent = totalSales.toFixed(2);
  profitAmountEl.textContent = totalProfit.toFixed(2);
}

function addSaleToUI(sale) {
  const li = document.createElement("li");

  li.innerHTML = `
    ${sale.item}GB — Price: GHS ${sale.price.toFixed(2)} — 
    Profit: GHS ${sale.profit.toFixed(2)}
    <button class="delete-btn">Delete</button>
  `;

  li.querySelector(".delete-btn").addEventListener("click", () => {
    sales = sales.filter(s => s.id !== sale.id);
    saveToStorage();
    li.remove();
    updateTotals();
  });

  salesList.appendChild(li);
}

function addSale() {
  const item = itemSelect.value;
  const price = parseFloat(priceInput.value);
  const profit = profitMap[item];

  if (!item) {
    alart("Please select a data bundle");
    return;
  }

  if (!price) {
    alert("Enter a valid price");
    return;
  }

  const sale = {
    id: Date.now(),
    item: item,
    price: price,
    profit: profit,
    date: new Date().toISOString()
  };

  sales.push(sale);
  addSaleToUI(sale);
  updateTotals();
  saveToStorage();

  priceInput.value = "";
  itemSelect.selectedIndex = 0;
}

addBtn.addEventListener("click", addSale);
priceInput.addEventListener("keydown", e => e.key === "Enter" && addSale());

// Auto-fill price = default value per item (you can change defaults)
const defaultPrices = {
  "500": 3,
  "1": 6, 
  "2": 11, 
  "3": 16, 
  "4": 22, 
  "5": 27,
  "6": 31, 
  "7": 38, 
  "8": 41, 
  "10": 50,
  "15": 70, 
  "20": 91, 
  "25": 115, 
  "30": 132,
  "40": 175, 
  "50": 210, 
  "100": 405
};

itemSelect.addEventListener("input", () => {

  if (itemSelect.value === "") {
    priceInput.value = "";
    return;
  }
  
  priceInput.value = defaultPrices[itemSelect.value] || "";
});

// Clear all
clearBtn.addEventListener("click", () => {
  if (!confirm("Clear today's sales?")) return;
  sales = [];
  salesList.innerHTML = "";
  updateTotals();
  saveToStorage();
});

// Export Excel
exportBtn.addEventListener("click", () => {
  let csv = "Item,Price,Profit,Date\n";

  sales.forEach(s => {
    csv += `${s.item}GB,${s.price},${s.profit},${s.date}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "daily_sales.csv";
  a.click();
});

// Daily report
dailyReportBtn.addEventListener("click", () => {
  reportBox.innerHTML = `
    <h3>Daily Report</h3>
    <p>Total Sales: GHS ${totalSales.toFixed(2)}</p>
    <p>Total Profit: GHS ${totalProfit.toFixed(2)}</p>
    <p>Items Sold: ${sales.length}</p>
  `;
});

// Monthly summary
monthlyReportBtn.addEventListener("click", () => {
  let monthTotalSales = 0;
  let monthTotalProfit = 0;

  sales.forEach(s => {
    monthTotalSales += s.price;
    monthTotalProfit += s.profit;
  });

  reportBox.innerHTML = `
    <h3>Monthly Summary</h3>
    <p>Total Sales: GHS ${monthTotalSales.toFixed(2)}</p>
    <p>Total Profit: GHS ${monthTotalProfit.toFixed(2)}</p>
  `;
});

// DARK MODE TOGGLE
// const modeToggle = document.getElementById("modeToggle");

// modeToggle.addEventListener("click", () => {
//   document.body.classList.toggle("dark");

//   if (document.body.classList.contains("dark")) {
//     modeToggle.textContent = "☀️";
//   } else {
//     modeToggle.textContent = "🌙";
//   }
// });


