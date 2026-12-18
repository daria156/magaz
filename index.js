
let products = [
    {
        name: "iPhone 17",
        price: 85000,
        category: "cat1",
        image: "айфон 17.jpg"
    },
    {
        name: "iPhone 18 Pro",
        price: 145000,
        category: "cat1",
        image: "айфон 18про.jpg"
    },
    {
        name: "Google Pixel 9",
        price: 65000,
        category: "cat3",
        image: "гугл пиксель9.jpg"
    },
    {
        name: "Google Pixel 10 Pro",
        price: 95000,
        category: "cat3",
        image: "гугл пиксель 10про.jpg"
    },
    {
        name: "Google Pixel 11 Pro",
        price: 110000,
        category: "cat3",
        image: "гугл пиксель 11про.jpg"
    },
    {
        name: "Xiaomi 18T",
        price: 75000,
        category: "cat4",
        image: "ксяоми 18т.jpg"
    },
    {
        name: "Xiaomi 17",
        price: 60000,
        category: "cat4",
        image: "ксяоми17.jpg"
    },
    {
        name: "Xiaomi 17 Ultra",
        price: 90000,
        category: "cat4",
        image: "ксяоми17ульта.jpg"
    },
    {
        name: "Samsung Galaxy Z Flip",
        price: 80000,
        category: "cat2",
        image: "самсунг флип.jpg"
    },
    {
        name: "Samsung Galaxy Z Fold",
        price: 130000,
        category: "cat2",
        image: "самсунг флод.jpg"
    },
    {
        name: "Samsung Galaxy 26",
        price: 100000,
        category: "cat2",
        image: "самсунг26.jpg"
    }
];


let productBlock = document.getElementById("product");

let searchInput = document.getElementById("search-input");
let searchButton = document.getElementById("button-search");

let category1 = document.getElementById("category1");
let category2 = document.getElementById("category2");
let category3 = document.getElementById("category3");
let category4 = document.getElementById("category4");

let priceFrom = document.getElementById("price-form");
let priceTo = document.getElementById("price-to");

let openPage = document.getElementById("open-page");
let addPage = document.getElementById("add-page");
let mainContainer = document.querySelector(".main-container");

let productName = document.getElementById("product-name");
let productPrice = document.getElementById("product-price");
let productImage = document.getElementById("product-image");
let productCategory = document.getElementById("product-category");

let addButton = document.getElementById("add-product");
let backButton = document.getElementById("back-button");


function showProducts(list) {

    productBlock.innerHTML = "";

    if (list.length == 0) {
        productBlock.innerHTML = "<p>Товары не найдены</p>";
        return;
    }

    list.forEach(function(item) {

        let card = document.createElement("div");
        card.className = "product-card";

        let image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        let name = document.createElement("h3");
        name.textContent = item.name;

        let price = document.createElement("p");
        price.textContent = item.price.toLocaleString("ru-RU") + " ₽";

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(price);

        productBlock.appendChild(card);
    });
}

showProducts(products);


function filterProducts() {

    let search = searchInput.value.toLowerCase().trim();

    let minPrice = priceFrom.value == "" ? 0 : Number(priceFrom.value);
    let maxPrice = priceTo.value == "" ? Infinity : Number(priceTo.value);

    let noCategory = !category1.checked &&
                     !category2.checked &&
                     !category3.checked &&
                     !category4.checked;

    let result = products.filter(function(item) {

        let searchCheck = item.name.toLowerCase().includes(search);

     
        let categoryCheck = noCategory ||
            (category1.checked && item.category == "cat1") ||
            (category2.checked && item.category == "cat2") ||
            (category3.checked && item.category == "cat3") ||
            (category4.checked && item.category == "cat4");


        let priceCheck = item.price >= minPrice &&
                         item.price <= maxPrice;

        return searchCheck && categoryCheck && priceCheck;
    });

    showProducts(result);
}

searchButton.addEventListener("click", filterProducts);

searchInput.addEventListener("input", filterProducts);

searchInput.addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        filterProducts();
    }
});

category1.addEventListener("change", filterProducts);
category2.addEventListener("change", filterProducts);
category3.addEventListener("change", filterProducts);
category4.addEventListener("change", filterProducts);

priceFrom.addEventListener("input", filterProducts);
priceTo.addEventListener("input", filterProducts);


if (openPage != null) {
    openPage.addEventListener("click", function() {
        mainContainer.style.display = "none";
        addPage.style.display = "block";
        openPage.style.display = "none";
    });
}

backButton.addEventListener("click", function() {
    addPage.style.display = "none";
    mainContainer.style.display = "flex";

    if (openPage != null) {
        openPage.style.display = "block";
    }

    filterProducts();
});

addButton.addEventListener("click", function() {

    let name = productName.value.trim();
    let price = Number(productPrice.value);
    let category = productCategory.value;
    let file = productImage.files[0];

    if (name == "" || price <= 0 || !file) {
        alert("Заполните все поля!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function() {

        let newProduct = {
            name: name,
            price: price,
            category: category,
            image: reader.result
        };

        products.push(newProduct);

        searchInput.value = "";
        priceFrom.value = "";
        priceTo.value = "";

        category1.checked = false;
        category2.checked = false;
        category3.checked = false;
        category4.checked = false;

        showProducts(products);


        productName.value = "";
        productPrice.value = "";
        productImage.value = "";


        addPage.style.display = "none";
        mainContainer.style.display = "flex";

        if (openPage != null) {
            openPage.style.display = "block";
        }
    };

    reader.readAsDataURL(file);
});
















