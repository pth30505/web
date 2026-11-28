let plants = [];
let bag = [];
const key = "dana3021-niche21-bag";
const products = document.getElementById("products");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");
// 1. Load products from JSON
async function loadPlants() {
    if (!products) {
        return;
    }
    try {
        const response = await fetch("data.json");
        if (!response.ok) {
            throw new Error("Cannot load products");
        }
        plants = await response.json();
        filterPlants();
    } catch (error) {
        const status = document.getElementById("productStatus");
        if (status) {
            status.textContent =
                "Unable to load products. Please open the website using Live Server.";
        }
        console.error(error);
    }
}
// 2. Display product cards
function showPlants(items) {
    if (!products) {
        return;
    }
    products.innerHTML = "";
    const status = document.getElementById("productStatus");
    if (status) {
        if (items.length === 0) {
            status.textContent =
                "No products found. Try another search.";
        } else {
            status.textContent =
                items.length + " products found";
        }
    }
    for (let i = 0; i < items.length; i++) {
        const plant = items[i];
        const card = document.createElement("div");
        card.className = "col-12 col-sm-6 col-lg-4";
        card.innerHTML = `
            <article class="card plant-card h-100">
                <img src="${plant.image}"
                    alt="${plant.alt}"
                    class="card-img-top"
                    loading="lazy">
                <div class="card-body">
                    <h3>${plant.name}</h3>
                    <p>${plant.description}</p>
                    <p class="plant-price">
                        ${plant.price} ₸
                    </p>
                    <button type="button"
                        class="garden-button add-button">
                        Add to Bag
                    </button>
                </div>
            </article>
        `;
        const button = card.querySelector(".add-button");
        button.setAttribute(
            "aria-label",
            "Add " + plant.name + " to shopping bag"
        );
        button.addEventListener("click", function () {
            addPlant(plant);
            const message = document.getElementById("shopMessage");
            if (message) {
                message.textContent =
                    plant.name + " added to your bag.";
            }
        });
        products.appendChild(card);
    }
}
// 3. Search, filter and sort
function filterPlants() {
    if (!search || !category || !sort) {
        return;
    }
    const text = search.value.toLowerCase().trim();
    const selected = category.value;
    let result = plants.filter(function (plant) {
        const nameMatch =
            plant.name.toLowerCase().includes(text);
        const categoryMatch =
            selected === "all" ||
            plant.category === selected;
        return nameMatch && categoryMatch;
    });
    if (sort.value === "low") {
        result.sort(function (a, b) {
            return a.price - b.price;
        });
    } else if (sort.value === "high") {
        result.sort(function (a, b) {
            return b.price - a.price;
        });
    } else if (sort.value === "name") {
        result.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
    }
    showPlants(result);
}
if (search) {
    search.addEventListener("input", filterPlants);
}
if (category) {
    category.addEventListener("change", filterPlants);
}
if (sort) {
    sort.addEventListener("change", filterPlants);
}
// 4. Add product to shopping bag
function addPlant(plant) {
    const existing = bag.find(function (item) {
        return item.id === plant.id;
    });
    if (existing) {
        existing.quantity++;
    } else {
        bag.push({
            id: plant.id,
            name: plant.name,
            price: plant.price,
            quantity: 1
        });
    }
    saveBag();
    showBag();
}
// 5. Change product quantity
function changeQuantity(index, amount) {
    if (!bag[index]) {
        return;
    }
    bag[index].quantity += amount;
    if (bag[index].quantity <= 0) {
        bag.splice(index, 1);
    }
    saveBag();
    showBag();
}
// 6. Remove product
function removePlant(index) {
    bag.splice(index, 1);
    saveBag();
    showBag();
}
// 7. Save bag to localStorage
function saveBag() {
    const status = document.getElementById("bagStatus");
    try {
        localStorage.setItem(key, JSON.stringify(bag));
        if (status) {
            status.textContent = "";
        }
    } catch (error) {
        if (status) {
            status.textContent =
                "Your bag could not be saved.";
        }
    }
}
// 8. Load saved bag
function loadBag() {
    try {
        const saved = localStorage.getItem(key);
        if (saved) {
            const savedItems = JSON.parse(saved);
            if (Array.isArray(savedItems)) {
                bag = savedItems.filter(function (item) {
                    return item &&
                        typeof item.name === "string" &&
                        Number.isFinite(item.price) &&
                        item.price >= 0;
                });
                // Support items saved by the previous version
                for (let i = 0; i < bag.length; i++) {
                    if (!Number.isInteger(bag[i].quantity) ||
                        bag[i].quantity < 1) {
                        bag[i].quantity = 1;
                    }
                }
            }
        }
    } catch (error) {
        bag = [];
        const status = document.getElementById("bagStatus");
        if (status) {
            status.textContent =
                "Saved bag is unavailable.";
        }
    }
}
// 9. Display shopping bag
function showBag() {
    const list = document.getElementById("bagList");
    const count = document.getElementById("count");
    const totalElement = document.getElementById("total");
    if (!list || !count || !totalElement) {
        return;
    }
    list.innerHTML = "";
    let total = 0;
    let quantity = 0;
    if (bag.length === 0) {
        const empty = document.createElement("li");
        empty.className = "list-group-item";
        empty.textContent = "Your shopping bag is empty.";
        list.appendChild(empty);
    }
    for (let i = 0; i < bag.length; i++) {
        const item = document.createElement("li");
        item.className = "list-group-item bag-item";
        const name = document.createElement("span");
        name.textContent =
            bag[i].name + " — " +
            bag[i].price * bag[i].quantity + " ₸";
        const actions = document.createElement("div");
        actions.className = "bag-actions";
        // Minus button
        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "-";
        minus.className = "quantity-button";
        minus.setAttribute(
            "aria-label",
            "Decrease quantity of " + bag[i].name
        );
        minus.addEventListener("click", function () {
            changeQuantity(i, -1);
        });
        // Quantity
        const number = document.createElement("span");
        number.textContent = bag[i].quantity;
        // Plus button
        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.className = "quantity-button";
        plus.setAttribute(
            "aria-label",
            "Increase quantity of " + bag[i].name
        );
        plus.addEventListener("click", function () {
            changeQuantity(i, 1);
        });
        // Remove button
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Remove";
        remove.className = "remove-button";
        remove.setAttribute(
            "aria-label",
            "Remove " + bag[i].name
        );
        remove.addEventListener("click", function () {
            removePlant(i);
        });
        actions.appendChild(minus);
        actions.appendChild(number);
        actions.appendChild(plus);
        actions.appendChild(remove);
        item.appendChild(name);
        item.appendChild(actions);
        list.appendChild(item);
        total += bag[i].price * bag[i].quantity;
        quantity += bag[i].quantity;
    }
    count.textContent = quantity;
    totalElement.textContent = total + " ₸";
    const clearButton = document.getElementById("clearBag");
    if (clearButton) {
        clearButton.disabled = bag.length === 0;
    }
}
// 10. Clear shopping bag
const clearButton = document.getElementById("clearBag");
if (clearButton) {
    clearButton.addEventListener("click", function () {
        bag = [];
        saveBag();
        showBag();
    });
}
// 11. Show form error
function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (input && error) {
        error.textContent = message;
        input.classList.add("invalid-field");
        input.setAttribute("aria-invalid", "true");
    }
}
// 12. Clear form errors
function clearErrors() {
    const errors = document.querySelectorAll(".error");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
    const inputs = document.querySelectorAll(".invalid-field");
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove("invalid-field");
        inputs[i].removeAttribute("aria-invalid");
    }
}
// 13. Contact form validation
const form = document.getElementById("contactForm");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        clearErrors();
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const topicInput = document.getElementById("topic");
        const messageInput = document.getElementById("message");
        const result = document.getElementById("formResult");
        if (!nameInput || !emailInput || !topicInput ||
            !messageInput || !result) {
            return;
        }
        result.textContent = "";
        result.className = "";
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const topic = topicInput.value;
        const message = messageInput.value.trim();
        let valid = true;
        // Name validation
        if (name.length < 2) {
            showError(
                "name",
                "nameError",
                "Please enter at least 2 characters."
            );
            valid = false;
        }
        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showError(
                "email",
                "emailError",
                "Please enter a valid email address."
            );
            valid = false;
        }
        // Topic validation
        if (topic === "") {
            showError(
                "topic",
                "topicError",
                "Please choose a topic."
            );
            valid = false;
        }
        // Message validation
        if (message.length < 10) {
            showError(
                "message",
                "messageError",
                "Your message must contain at least 10 characters."
            );
            valid = false;
        }
        // Success or error state
        if (valid) {
            result.textContent =
                "Thank you, " + name +
                "! Your form has been completed successfully. " +
                "This is a demo; no message was sent.";
            result.className = "success-message";
            form.reset();
        } else {
            const firstError =
                form.querySelector(".invalid-field");
            if (firstError) {
                firstError.focus();
            }
        }
    });
}
// Start website
loadBag();
showBag();
loadPlants();