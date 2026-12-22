
/* ==========================================
   ARRAYLAB - COMPLETE JAVASCRIPT
   STEP 5.1: DASHBOARD FUNCTIONALITY
========================================== */

// 1. PRODUCT DATA
const products = [
    { id: 1, name: "MacBook Pro", category: "Electronics", price: 1999, stock: 12 },
    { id: 2, name: "Wireless Mouse", category: "Accessories", price: 49, stock: 35 },
    { id: 3, name: "Mechanical Keyboard", category: "Accessories", price: 129, stock: 8 },
    { id: 4, name: "4K Monitor", category: "Electronics", price: 599, stock: 15 },
    { id: 5, name: "Office Chair", category: "Furniture", price: 299, stock: 4 },
    { id: 6, name: "USB-C Hub", category: "Accessories", price: 79, stock: 0 },
    { id: 7, name: "Standing Desk", category: "Furniture", price: 450, stock: 9 },
    { id: 8, name: "Webcam HD", category: "Electronics", price: 89, stock: 22 }
];

// 2. GET HTML ELEMENTS
const totalProductsElement = document.getElementById("totalProducts");
const availableProductsElement = document.getElementById("availableProducts");
const inventoryValueElement = document.getElementById("inventoryValue");
const lowStockElement = document.getElementById("lowStock");

const productTableBody = document.getElementById("productTableBody");
const productCountElement = document.getElementById("productCount");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const stockFilter = document.getElementById("stockFilter");

const methodOutput = document.getElementById("methodOutput");

// 3. UPDATE DASHBOARD STATISTICS
function updateStatistics() {
    const totalProducts = products.length;

    const availableProducts = products.filter(product => {
        return product.stock > 0;
    }).length;

    const inventoryValue = products.reduce((total, product) => {
        return total + product.price * product.stock;
    }, 0);

    const lowStock = products.filter(product => {
        return product.stock > 0 && product.stock < 10;
    }).length;

    totalProductsElement.textContent = totalProducts;
    availableProductsElement.textContent = availableProducts;
    inventoryValueElement.textContent = "$" + inventoryValue.toLocaleString("en-US");
    lowStockElement.textContent = lowStock;
}

// 4. RENDER PRODUCTS IN TABLE
function renderProducts(productList) {
    productTableBody.innerHTML = "";

    productCountElement.textContent =
        `${productList.length} Products`;

    if (productList.length === 0) {
        productTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; padding:30px;">
                    No products found.
                </td>
            </tr>
        `;
        return;
    }

    productList.forEach(product => {
        let status = "";
        let statusClass = "";

        if (product.stock === 0) {
            status = "Out of Stock";
            statusClass = "out";
        } else if (product.stock < 10) {
            status = "Low Stock";
            statusClass = "low";
        } else {
            status = "Available";
            statusClass = "available";
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${product.name}</strong></td>
            <td>${product.category}</td>
            <td>$${product.price.toLocaleString("en-US")}</td>
            <td>${product.stock}</td>
            <td>
                <span class="status ${statusClass}">
                    ${status}
                </span>
            </td>
        `;

        productTableBody.appendChild(row);
    });
}

// 5. SEARCH AND FILTER FUNCTIONALITY
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedStock = stockFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        let matchesStock = true;

        if (selectedStock === "available") {
            matchesStock = product.stock >= 10;
        } else if (selectedStock === "low") {
            matchesStock = product.stock > 0 && product.stock < 10;
        } else if (selectedStock === "out") {
            matchesStock = product.stock === 0;
        }

        return matchesSearch && matchesCategory && matchesStock;
    });

    renderProducts(filteredProducts);
}

// 6. MAP METHOD
function runMap() {
    const result = products.map(product => {
        return {
            productName: product.name,
            productPrice: `$${product.price}`
        };
    });

    showOutput("map()", result);
}

// 7. FILTER METHOD
function runFilter() {
    const result = products.filter(product => {
        return product.stock > 10;
    });

    showOutput("filter()", result);
}

// 8. REDUCE METHOD
function runReduce() {
    const result = products.reduce((total, product) => {
        return total + product.price * product.stock;
    }, 0);

    showOutput("reduce()", {
        message: "Total Inventory Value",
        totalValue: `$${result.toLocaleString("en-US")}`
    });
}

// 9. FIND METHOD
function runFind() {
    const result = products.find(product => {
        return product.name === "MacBook Pro";
    });

    showOutput("find()", result);
}

// 10. SOME METHOD
function runSome() {
    const result = products.some(product => {
        return product.stock === 0;
    });

    showOutput("some()", {
        question: "Is any product out of stock?",
        answer: result
    });
}

// 11. EVERY METHOD
function runEvery() {
    const result = products.every(product => {
        return product.price > 0;
    });

    showOutput("every()", {
        question: "Do all products have valid prices?",
        answer: result
    });
}

// 12. FLAT METHOD
function runFlat() {
    const nestedCategories = [
        ["Electronics", "Computers"],
        ["Accessories", "Keyboards"],
        ["Furniture", "Chairs"]
    ];

    const result = nestedCategories.flat();

    showOutput("flat()", result);
}

// 13. DISPLAY METHOD OUTPUT
function showOutput(methodName, result) {
    methodOutput.textContent =
        `Method: ${methodName}\n\n` +
        JSON.stringify(result, null, 4);
}

// 14. METHOD BUTTON EVENTS
const methodButtons = document.querySelectorAll("[data-method]");

methodButtons.forEach(button => {
    button.addEventListener("click", () => {

        const method = button.dataset.method;

        switch (method) {
            case "map":
                runMap();
                break;

            case "filter":
                runFilter();
                break;

            case "reduce":
                runReduce();
                break;

            case "find":
                runFind();
                break;

            case "some":
                runSome();
                break;

            case "every":
                runEvery();
                break;

            case "flat":
                runFlat();
                break;

            default:
                showOutput("Unknown Method", "Method not found.");
        }
    });
});

// 15. SEARCH AND FILTER EVENTS
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
stockFilter.addEventListener("change", filterProducts);

// 16. INITIALIZE DASHBOARD
updateStatistics();
renderProducts(products);

console.log("ArrayLab Dashboard Initialized Successfully!");
console.table(products);
