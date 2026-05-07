let gcashTransactions = getData("gcashTransactions") || [];

// 📊 PROFIT RULE (STEP BASED)
function getProfit(amount) {

    if (amount < 100) return 0;

    // Round down to nearest 1000 step
    // 100–1000 => 1 block => 10
    // 1001–2000 => 2 blocks => 20
    // etc.

    let blocks = Math.ceil(amount / 1000);

    return blocks * 10;
}

function renderTransactions() {

    const table = document.getElementById("transactionTable");
    table.innerHTML = "";

    const filterDate = document.getElementById("filterDate").value;

    let selectedTotal = 0;
    let totalProfit = 0;

    gcashTransactions.forEach(t => {

        const date = t.date;
        const time = t.time;

        const show = !filterDate || date === filterDate;
        if (!show) return;

        const profit = getProfit(t.amount);

        selectedTotal += Number(t.amount);
        totalProfit += profit;

        table.innerHTML += `
        <tr class="border-b">

            <td class="p-4 font-semibold text-red-500">
                ₱${t.amount}
            </td>

            <td class="p-4">
                ${t.note || "-"}
            </td>

            <td class="p-4 text-gray-600">
                ${date}
            </td>

            <td class="p-4 text-gray-600">
                ${time}
            </td>

            <td class="p-4 text-right">

                <button
                    onclick="deleteTransaction(${t.id})"
                    class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                    Delete
                </button>

            </td>

        </tr>
        `;
    });

    document.getElementById("dailyCashOut").innerText =
        "₱" + selectedTotal;

    const profitBox = document.getElementById("dailyProfit");
    if (profitBox) {
        profitBox.innerText = "₱" + totalProfit;
    }
}

function addCashOut() {

    const amount = Number(document.getElementById("transactionAmount").value);
    const note = document.getElementById("transactionNote").value;

    if (!amount || amount <= 0) {
        alert("Enter valid amount");
        return;
    }

    const now = new Date();

    gcashTransactions.push({
        id: Date.now(),
        amount,
        note,
        date: now.toISOString().split("T")[0],
        time: now.toLocaleTimeString()
    });

    saveData("gcashTransactions", gcashTransactions);

    renderTransactions();

    document.getElementById("transactionAmount").value = "";
    document.getElementById("transactionNote").value = "";
}

function deleteTransaction(id) {

    gcashTransactions =
        gcashTransactions.filter(t => t.id !== id);

    saveData("gcashTransactions", gcashTransactions);

    renderTransactions();
}

renderTransactions();