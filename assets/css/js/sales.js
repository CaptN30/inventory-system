let products = getData("products") || [];
let sales = getData("sales") || [];

const container =
    document.getElementById("salesContainer");

function renderSales() {

    container.innerHTML = "";

    products.forEach(product => {

        const srp = product.srp || product.price;

        container.innerHTML += `
        <div class="bg-white p-5 rounded-xl shadow hover:shadow-lg transition border border-gray-100">

            <!-- HEADER -->
            <div class="flex justify-between items-start mb-3">

                <h2 class="text-lg font-bold text-gray-800">
                    ${product.name}
                </h2>

                <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    Stock: ${product.stock}
                </span>

            </div>

            <!-- PRICE INFO -->
            <div class="space-y-1 text-sm text-gray-600">

                <p>
                    💵 Price:
                    <span class="font-semibold text-green-600">
                        ₱${product.price}
                    </span>
                </p>

                <p>
                    🏷 SRP:
                    <span class="font-semibold text-blue-600">
                        ₱${srp}
                    </span>
                </p>

            </div>

            <!-- QUANTITY -->
            <div class="mt-4">

                <label class="text-sm font-medium text-gray-700">
                    Quantity
                </label>

                <input
                    type="number"
                    id="qty-${product.id}"
                    min="1"
                    max="${product.stock}"
                    value="1"
                    class="border p-2 rounded w-full mt-1"
                >

            </div>

            <!-- ACTION -->
            <button
                onclick="sellProduct(${product.id})"
                class="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold"
            >
                ➕ Sell Product
            </button>

        </div>
        `;
    });
}

function sellProduct(id) {

    const product =
        products.find(p => p.id === id);

    const qtyInput =
        document.getElementById(`qty-${id}`);

    const quantity =
        Number(qtyInput.value);

    // VALIDATION
    if (!quantity || quantity <= 0) {
        alert("Invalid quantity");
        return;
    }

    if (product.stock < quantity) {
        alert("Not enough stock");
        return;
    }

    // UPDATE STOCK
    product.stock -= quantity;

    const total = product.price * quantity;

    // SAVE SALE RECORD
    sales.push({
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        quantity: quantity,
        price: product.price,
        srp: product.srp || product.price,
        total: total,
        timestamp: new Date().toISOString()
    });

    saveData("products", products);
    saveData("sales", sales);

    // RESET INPUT
    qtyInput.value = 1;

    renderSales();
}

renderSales();