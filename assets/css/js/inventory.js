let products = getData("products");

function addProduct() {

    const name =
        document.getElementById("productName").value;

    // CAPITAL / COST PRICE
    const price =
        document.getElementById("productPrice").value;

    // SELLING PRICE / SRP
    const srp =
        document.getElementById("productSRP").value;

    const stock =
        document.getElementById("productStock").value;

    if(!name || !price || !srp || !stock) {
        alert("Please fill all fields");
        return;
    }

    const product = {
        id: Date.now(),
        name,
        price: Number(price),
        srp: Number(srp),
        stock: Number(stock)
    };

    products.push(product);

    saveData("products", products);

    renderProducts();

    // CLEAR INPUTS
    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productSRP").value = "";
    document.getElementById("productStock").value = "";
}

function renderProducts() {

    const table =
        document.getElementById("productTable");

    table.innerHTML = "";

    products.forEach(product => {

        table.innerHTML += `
        <tr class="border-b">

            <!-- PRODUCT NAME -->
            <td class="p-3">
                ${product.name}
            </td>

            <!-- CAPITAL PRICE -->
            <td class="p-3">
                ₱${product.price}
            </td>

            <!-- SRP -->
            <td class="p-3">
                ₱${product.srp}
            </td>

            <!-- STOCK -->
            <td class="p-3">
                ${product.stock}
            </td>

            <!-- PROFIT -->
            <td class="p-3 text-green-600 font-semibold">
                ₱${product.srp - product.price}
            </td>

            <!-- ACTIONS -->
            <td class="p-3 flex gap-2">

                <!-- EDIT BUTTON -->
                <button
                    onclick="editProduct(${product.id})"
                    class="bg-blue-500 text-white px-3 py-1 rounded"
                >
                    Edit
                </button>

                <!-- DELETE BUTTON -->
                <button
                    onclick="deleteProduct(${product.id})"
                    class="bg-red-500 text-white px-3 py-1 rounded"
                >
                    Delete
                </button>

            </td>

        </tr>
        `;
    });
}

function editProduct(id) {

    const product =
        products.find(product => product.id === id);

    // PROMPTS
    const newName = prompt(
        "Edit Product Name:",
        product.name
    );

    const newPrice = prompt(
        "Edit Capital Price:",
        product.price
    );

    const newSRP = prompt(
        "Edit SRP:",
        product.srp
    );

    const newStock = prompt(
        "Edit Stock:",
        product.stock
    );

    // VALIDATION
    if(
        !newName ||
        !newPrice ||
        !newSRP ||
        !newStock
    ) {
        alert("All fields are required");
        return;
    }

    // UPDATE PRODUCT
    product.name = newName;
    product.price = Number(newPrice);
    product.srp = Number(newSRP);
    product.stock = Number(newStock);

    saveData("products", products);

    renderProducts();

    alert("Product updated successfully");
}

function deleteProduct(id) {

    // DELETE PRODUCT
    products = products.filter(
        product => product.id !== id
    );

    saveData("products", products);

    // DELETE RELATED SALES
    let sales = getData("sales ");

    sales = sales.filter(
        sale => sale.productId !== id
    );

    saveData("sales", sales);

    renderProducts();

    alert(
        "Product and related sales deleted."
    );
}

renderProducts();