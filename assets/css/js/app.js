
const products =
    getData("products");

const sales =
    getData("sales");

const budget =
    getData("budget");

document.getElementById(
    "totalProducts"
).innerText = products.length;

document.getElementById(
    "totalSales"
).innerText =
    "₱" +
    sales.reduce(
        (sum, sale) =>
            sum + Number(sale.total),
        0
    );

document.getElementById(
    "totalExpenses"
).innerText =
    "₱" +
    (budget.expenses || 0);

document.getElementById(
    "remainingBudget"
).innerText =
    "₱" +
    (budget.remaining || 0);


function cleanSales() {

    const products = getData("products");
    let sales = getData("sales");

    const validProductIds = products.map(
        p => Number(p.id)
    );

    sales = sales.filter(
        sale => validProductIds.includes(
            Number(sale.productId)
        )
    );

    saveData("sales", sales);
}

cleanSales();


// GET SALES
function getSales() {
    return getData("sales") || [];
}

// FILTER SALES BY DATE
function getSalesByDate(date) {

    let sales = getSales();

    return sales.filter(s => {
        return s.timestamp && s.timestamp.startsWith(date);
    });
}

// UPDATE DASHBOARD TOTAL
function updateCalendarTotal(date) {

    let sales = getSalesByDate(date);

    let total = sales.reduce((sum, s) => sum + Number(s.total), 0);

    document.getElementById("calendarTotal").innerText = "₱" + total;
}

// HANDLE DATE PICKER
document.getElementById("datePicker").addEventListener("change", (e) => {

    let date = e.target.value;

    document.getElementById("selectedDate").innerText = date;

    updateCalendarTotal(date);
});

// INITIAL LOAD (TODAY)
window.addEventListener("DOMContentLoaded", () => {

    let today = new Date().toISOString().split("T")[0];

    document.getElementById("datePicker").value = today;
    document.getElementById("selectedDate").innerText = today;

    updateCalendarTotal(today);
});