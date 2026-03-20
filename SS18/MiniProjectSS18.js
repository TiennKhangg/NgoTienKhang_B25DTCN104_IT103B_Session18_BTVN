let productList = [
    { id: 1, name: "Cá chuối", category: "Điện tử", price: 23000, quantity: 12, description: "Sekio" },
];

productList = JSON.parse(localStorage.getItem("products")) || [];

let editingId = null;


// render products
function renderProducts() {
    let tableBody = document.getElementById("productTableBody");
    let emptyState = document.getElementById("emptyState");

    let totalProductsEl = document.getElementById("totalProducts");
    totalProductsEl.innerText = productList.length;

    let totalValueEl = document.getElementById("totalValue");
    let totalValue = productList.reduce((sum, item) => sum + item.price * item.quantity, 0);
    totalValueEl.innerText = `${totalValue.toLocaleString()}đ`;

    let totalQuantityEl = document.getElementById("totalQuantity");
    let totalQuantity = productList.reduce((sum, item) => sum + item.quantity, 0);
    totalQuantityEl.innerText = totalQuantity;

    if (productList.length === 0) {
        tableBody.innerHTML = "";
        emptyState.style.display = "block";
        emptyState.innerHTML = `
            <div class="empty-state-icon">📦</div>
            <div class="empty-state-text">
              Chưa có sản phẩm nào. Hãy thêm sản phẩm mới!
            </div>
        `;
    } else {
        let html = "";

        for (let i = 0; i < productList.length; i++) {
            html += `
            <tr>
                <td>${productList[i].id}</td>
                <td><strong>${productList[i].name}</strong></td>
                <td>${productList[i].category}</td>
                <td class="price">${productList[i].price.toLocaleString()}₫</td>
                <td class="quantity">${productList[i].quantity}</td>
                <td class="description">${productList[i].description}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${productList[i].id})">
                      ✏️ Sửa
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(${productList[i].id})">
                      🗑️ Xóa
                    </button>
                  </div>
                </td>
            </tr>
            `;
        }

        tableBody.innerHTML = html;
        emptyState.style.display = "none";

        localStorage.setItem("products", JSON.stringify(productList));
    }
}
renderProducts();


// add / update product
document.getElementById("productForm").addEventListener("submit", handleSubmit);

function handleSubmit(event) {
    event.preventDefault();

    let name = document.getElementById("productName").value;
    let category = document.getElementById("productCategory").value;
    let price = document.getElementById("productPrice").value;
    let quantity = document.getElementById("productQuantity").value;
    let description = document.getElementById("productDescription").value;

    let newProduct = {
        id: editingId ? editingId : Date.now(),
        name,
        category,
        price: Number(price),
        quantity: Number(quantity),
        description
    };

    if (editingId) {
        productList = productList.map(p => p.id === editingId ? newProduct : p);
        editingId = null;
    } else {
        productList.push(newProduct);
    }

    localStorage.setItem("products", JSON.stringify(productList));
    renderProducts();

    document.getElementById("productForm").reset();
    document.getElementById("formTitle").innerText = "Thêm Sản Phẩm Mới";
    document.getElementById("submitBtn").innerText = "➕ Thêm Sản Phẩm";
    document.getElementById("cancelBtn").style.display = "none";
}


// delete 1 product
function deleteProduct(id) {
    let index = productList.findIndex(p => p.id === id);
    if (index === -1) return;

    let confirmDelete = confirm(`Bạn có muốn xóa "${productList[index].name}" không?`);

    if (confirmDelete) {
        productList.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(productList));
        renderProducts();
    }
}


// delete all
document.getElementById("clearAllBtn").addEventListener("click", clearAllProducts);

function clearAllProducts() {
    let confirmDelete = confirm("Bạn có muốn xóa toàn bộ sản phẩm không?");

    if (confirmDelete) {
        productList = [];
        localStorage.setItem("products", JSON.stringify(productList));
        renderProducts();
    } else {
        alert("Đã hủy thao tác");
    }
}


// edit product
function editProduct(id) {
    let product = productList.find(p => p.id === id);

    document.getElementById("productName").value = product.name;
    document.getElementById("productCategory").value = product.category;
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productQuantity").value = product.quantity;
    document.getElementById("productDescription").value = product.description;

    editingId = id;

    document.getElementById("formTitle").innerText = "Chỉnh Sửa Sản Phẩm";
    document.getElementById("submitBtn").innerText = "Cập Nhật";
    document.getElementById("cancelBtn").style.display = "inline-block";
}


// cancel edit
document.getElementById("cancelBtn").onclick = function () {
    editingId = null;

    document.getElementById("productForm").reset();
    document.getElementById("formTitle").innerText = "Thêm Sản Phẩm Mới";
    document.getElementById("submitBtn").innerText = "➕ Thêm Sản Phẩm";
    document.getElementById("cancelBtn").style.display = "none";
};


// filter
function filterProducts() {
    let keyword = document.getElementById("searchInput").value.trim().toLowerCase();
    let selectedCategory = document.getElementById("filterCategory").value;

    let filteredList = productList.filter(product => {
        let matchKeyword =
            product.name.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword);

        let matchCategory =
            selectedCategory === "" || product.category === selectedCategory;

        return matchKeyword && matchCategory;
    });

    renderFilteredProducts(filteredList);
}

document.getElementById("searchInput").addEventListener("input", filterProducts);
document.getElementById("filterCategory").addEventListener("change", filterProducts);


// render filtered list
function renderFilteredProducts(list) {
    let tableBody = document.getElementById("productTableBody");
    let emptyState = document.getElementById("emptyState");

    if (list.length === 0) {
        tableBody.innerHTML = "";
        emptyState.style.display = "block";
        emptyState.innerHTML = `
            <div class="empty-state-icon">📦</div>
            <div class="empty-state-text">
              Không tìm thấy sản phẩm phù hợp
            </div>
        `;
    } else {
        let html = "";

        for (let i = 0; i < list.length; i++) {
            html += `
                <tr>
                    <td>${list[i].id}</td>
                    <td><strong>${list[i].name}</strong></td>
                    <td>${list[i].category}</td>
                    <td class="price">${list[i].price.toLocaleString()}₫</td>
                    <td class="quantity">${list[i].quantity}</td>
                    <td class="description">${list[i].description}</td>
                    <td>
                        <div class="action-buttons">
                            <button onclick="editProduct(${list[i].id})">✏️</button>
                            <button onclick="deleteProduct(${list[i].id})">🗑️</button>
                        </div>
                    </td>
                </tr>
            `;
        }

        tableBody.innerHTML = html;
        emptyState.style.display = "none";
    }
}