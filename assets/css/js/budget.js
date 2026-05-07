
function saveBudget() {

    const capital =
        Number(
            document.getElementById("capital").value
        );

    const expenses =
        Number(
            document.getElementById("expenses").value
        );

    const sales =
        getData("sales");

    const totalSales =
        sales.reduce(
            (sum, sale) =>
                sum + Number(sale.total),
            0
        );

    const remaining =
        capital + totalSales - expenses;

    saveData("budget", {
        capital,
        expenses,
        totalSales,
        remaining
    });

    alert(
        `Remaining Budget: ₱${remaining}`
    );
}