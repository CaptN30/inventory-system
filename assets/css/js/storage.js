
 function saveData(key, data) {
        localStorage.setItem(
            key,
            JSON.stringify(data)
        );
    }

    function getData(key) {
        return JSON.parse(
            localStorage.getItem(key)
        ) || [];
    }

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function getSales() {
    return JSON.parse(localStorage.getItem("sales")) || [];
}

function saveSales(data) {
    localStorage.setItem("sales", JSON.stringify(data));
}

function saveProducts(data) {
    localStorage.setItem("products", JSON.stringify(data));
}