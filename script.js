
const viewMenuButton = document.querySelector("#view-menu");

console.log(viewMenuButton);

if (viewMenuButton) {
    viewMenuButton.addEventListener("click", function() {
        window.location.href = "menu.html";
    });
}

const viewButton = document.querySelector("#view-menu-2");

console.log(viewButton);

if (viewButton) {
    viewButton.addEventListener("click", function() {
        window.location.href = "menu.html";
    });
}

const menuButtonContainer = document.querySelector(".butcollect");
const pizza = menuButtonContainer && menuButtonContainer.querySelector("#pizza");

console.log(pizza);

const pizzaSection = document.querySelector(".popular-pizzas");
if (pizza && pizzaSection) {
    pizza.addEventListener("click", function() {
        pizzaSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

const sides = menuButtonContainer && menuButtonContainer.querySelector("#sides");

console.log(sides);

const sidesSection = document.querySelector(".sides:not(.drink)");
if (sides && sidesSection) {
    sides.addEventListener("click", function() {
        sidesSection.scrollIntoView({
            behavior: "smooth"
        });
    });
}

const drinks = menuButtonContainer && menuButtonContainer.querySelector("#drinks");

console.log(drinks);

const drinksSection = document.querySelector(".sides.drink");
if (drinks && drinksSection) {
    drinks.addEventListener("click", function() {
        drinksSection.scrollIntoView({
            behavior: "smooth"
        });
    });
}

const meetMama = document.querySelector(".order-now-4");

console.log(meetMama);

if(meetMama){
    meetMama.addEventListener("click", function() {
        window.location.href = "about.html";
    });
}

const find = document.querySelector(".find");

console.log(find);

if(find){
    find.addEventListener("click",function(){
        window.location.href = "menu.html";
    });
}

const order = document.querySelector(".order");

console.log(order);

if(order){
    order.addEventListener("click",function(){
        window.location.href = "order.html";
    });
}

const ordernow = document.querySelector(".order-menu-3");

console.log(ordernow);

if(ordernow){
    ordernow.addEventListener("click",function(){
        window.location.href = "order.html";
    });
}

const ordernow2 = document.querySelector("#order-now-hero");

console.log(ordernow2);

if(ordernow2){
    ordernow2.addEventListener("click",function(){
        window.location.href = "order.html";
    });
}

const order2 = document.querySelectorAll(".order-now-2");

order2.forEach(function(button) {
    button.addEventListener("click", function() {
        window.location.href = "order.html";
    });
});

const order3 = document.querySelectorAll(".order-now-3");

console.log(order3);

if(order3){
    order3.forEach(function(button) {
        button.addEventListener("click", function() {
            window.location.href = "order.html";
        });
    });
}

const last = document.querySelector("#go-to-checkout");

function getMissingPizzaPreferences() {
    const hasMeal = Boolean(JSON.parse(localStorage.getItem("selectedMeal")));
    const pizzas = JSON.parse(localStorage.getItem("selectPizzas")) || [];

    if (!hasMeal && pizzas.length === 0) {
        return [];
    }

    const preferenceGroups = document.querySelectorAll(".cheese");
    if (preferenceGroups.length === 0) {
        return ["pizza preferences"];
    }

    return Array.from(preferenceGroups)
        .filter(function(group) {
            return !group.querySelector("button.active");
        })
        .map(function(group) {
            return group.dataset.preference || "pizza preferences";
        });
}

function hasRequiredPizzaPreferences() {
    return getMissingPizzaPreferences().length === 0;
}

function formatPreferenceList(preferences) {
    if (preferences.length < 2) {
        return preferences[0] || "";
    }
    if (preferences.length === 2) {
        return preferences[0] + " and " + preferences[1];
    }
    return preferences.slice(0, -1).join(", ") + ", and " + preferences[preferences.length - 1];
}

if(last){
    last.addEventListener("click",function(){
        if (last.disabled || !hasRequiredPizzaPreferences()) {
            return;
        }
        sessionStorage.setItem("resumeOrderOnReturn", "true");
        window.location.href = "checkout.html";
    });
}

const back = document.querySelector(".back");

console.log(back);

if(back){
    back.addEventListener("click",function(){
        sessionStorage.setItem("resumeOrderOnReturn", "true");
        window.location.href = "order.html";
    });
}

const checkoutForm = document.querySelector("#checkout-form");

const fulfillmentInputs = document.querySelectorAll('input[name="delivery"]');
const pickupDetails = document.querySelector("#pickup-details");
const deliveryDetails = document.querySelector("#delivery-details");

function updateFulfillmentDetails() {
    const selectedFulfillment = document.querySelector('input[name="delivery"]:checked');
    const isPickup = selectedFulfillment && selectedFulfillment.value === "pickup";
    const isDelivery = selectedFulfillment && selectedFulfillment.value === "delivery";

    if (pickupDetails) {
        pickupDetails.hidden = !isPickup;
        pickupDetails.disabled = !isPickup;
    }

    if (deliveryDetails) {
        deliveryDetails.hidden = !isDelivery;
        deliveryDetails.disabled = !isDelivery;
    }
}

fulfillmentInputs.forEach(function(input) {
    input.addEventListener("change", updateFulfillmentDetails);
});
updateFulfillmentDetails();

const reviewPaymentButton = document.querySelector("#checkout-btn");
const checkoutReview = document.querySelector("#checkout-review");
const reviewBackButton = document.querySelector("#review-back");
const checkoutMeal = document.querySelector(".meal");
const checkoutSummaryButton = document.querySelector(".in #checkout-btn");
const checkoutSummaryHint = document.querySelector(".in .cho");

if (checkoutForm && reviewPaymentButton && checkoutReview && checkoutMeal) {
    reviewPaymentButton.addEventListener("click", function() {
        if (checkoutForm.checkValidity()) {
            const selectedFulfillment = document.querySelector('input[name="delivery"]:checked');
            const selectedPayment = document.querySelector('input[name="payment"]:checked');

            document.querySelector("#review-customer").textContent =
                document.querySelector("#checkout-first-name").value + " " +
                document.querySelector("#checkout-last-name").value;
            document.querySelector("#review-contact").textContent =
                document.querySelector("#checkout-email").value + " · " +
                document.querySelector("#checkout-phone").value;

            const fulfillmentSummary = document.querySelector("#review-fulfillment");
            if (selectedFulfillment.value === "pickup") {
                const pickupTime = document.querySelector("#pickup-time");
                fulfillmentSummary.textContent =
                    "Pickup at Mama's Pizza, Addis Ababa, Ethiopia · " +
                    pickupTime.options[pickupTime.selectedIndex].text;
            } else {
                const address = [
                    document.querySelector("#delivery-street").value,
                    document.querySelector("#delivery-apartment").value,
                    document.querySelector("#delivery-city").value,
                    document.querySelector("#delivery-region").value,
                    document.querySelector("#delivery-postal-code").value,
                    "Ethiopia"
                ].filter(Boolean);
                fulfillmentSummary.textContent = "Delivery to " + address.join(", ");
            }

            document.querySelector("#review-payment").textContent =
                "Selected method: " + selectedPayment.dataset.paymentLabel;

            const orderNotes = document.querySelector("#order-notes").value.trim();
            const reviewNotesCard = document.querySelector("#review-notes-card");
            reviewNotesCard.hidden = !orderNotes;
            document.querySelector("#review-notes").textContent = orderNotes;

            const sourceMealSummary = document.querySelector("#meal-summary");
            const sourceOrderItems = document.querySelector("#order-items");
            const reviewMealSummary = document.querySelector("#review-meal-summary");
            const reviewOrderItems = document.querySelector("#review-order-items");
            reviewMealSummary.replaceChildren();
            reviewOrderItems.replaceChildren();

            Array.from(sourceMealSummary.children).forEach(function(item) {
                reviewMealSummary.appendChild(item.cloneNode(true));
            });
            Array.from(sourceOrderItems.children).forEach(function(item) {
                reviewOrderItems.appendChild(item.cloneNode(true));
            });
            document.querySelector("#review-subtotal").textContent =
                document.querySelector("#subtotal").textContent;

            checkoutForm.hidden = true;
            checkoutReview.hidden = false;
            checkoutMeal.classList.add("is-reviewing");
            checkoutSummaryButton.hidden = true;
            checkoutSummaryHint.hidden = true;
            checkoutReview.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            checkoutForm.reportValidity();
        }
    });
}

if (checkoutForm && checkoutReview && reviewBackButton && checkoutMeal) {
    reviewBackButton.addEventListener("click", function() {
        checkoutReview.hidden = true;
        checkoutForm.hidden = false;
        checkoutMeal.classList.remove("is-reviewing");
        checkoutSummaryButton.hidden = false;
        checkoutSummaryHint.hidden = false;
        checkoutForm.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");

if (contactForm && contactFormStatus) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        contactFormStatus.textContent =
            "This demo form doesn't send messages yet. Please email ciao@mamaspizza.example or call +251 9XX XXX XXX.";
        contactFormStatus.hidden = false;
    });
}

const resumeOrderOnReturn = sessionStorage.getItem("resumeOrderOnReturn") === "true";
if (document.querySelector(".meal-choice")) {
    sessionStorage.removeItem("resumeOrderOnReturn");
    if (!resumeOrderOnReturn) {
        localStorage.removeItem("selectedMeal");
        localStorage.removeItem("selectPizzas");
        localStorage.removeItem("selectedSides");
        localStorage.removeItem("selectedDrinks");
    }
} else if (!document.querySelector("#checkout-form")) {
    sessionStorage.removeItem("resumeOrderOnReturn");
}

// Select all buttons that have the class "meal-choice"
const mealButtons = document.querySelectorAll(".meal-choice");
const savedMeal = JSON.parse(localStorage.getItem("selectedMeal"));

if (savedMeal) {
    const savedMealButton = Array.from(mealButtons).find(function(button) {
        return button.dataset.meal === savedMeal.name;
    });

    if (savedMealButton) {
        savedMealButton.classList.add("selected");
        savedMealButton.textContent = "Selected " + savedMeal.name + " Meal";
    }
}

mealButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const wasSelected = button.classList.contains("selected");

        mealButtons.forEach(function(btn) {
            btn.classList.remove("selected");
            btn.textContent = "Choose " + btn.dataset.meal + " Meal";
        });

        if (wasSelected) {
            localStorage.removeItem("selectedMeal");
        } else {
            button.classList.add("selected");

            const mealName = button.dataset.meal;
            button.textContent = "Selected " + mealName + " Meal";

            const mealPrice = Number(button.closest(".gp").dataset.price);
            const selectedMeal = {
                name: mealName,
                price: mealPrice
            };

            localStorage.setItem("selectedMeal", JSON.stringify(selectedMeal));
        }

        // Update the order summary
        updatePizzaSummary(
            JSON.parse(localStorage.getItem("selectPizzas")) || []
        );

    });

});


// Select all pizza cards
const pizzaCards = document.querySelectorAll(
    '.pizza .make[data-name]:not([data-type])'
);

const savedPizzaSelections = JSON.parse(localStorage.getItem("selectPizzas")) || [];

pizzaCards.forEach(function(card){
    const plusButton = card.querySelector(".plus");
    const quantityButton = card.querySelector(".quantity");
    const removeButton = card.querySelector(".remove-pizza");
    const savedPizza = savedPizzaSelections.find(function(pizza) {
        return pizza.name === card.dataset.name;
    });
    removeButton.setAttribute("aria-label", "Remove " + card.dataset.name + " from your order");

    if (savedPizza && Number.isFinite(Number(savedPizza.quantity)) && Number(savedPizza.quantity) > 0) {
        quantityButton.textContent = Number(savedPizza.quantity);
    }

    function updatePizzaCardSelection() {
        const quantity = Number(quantityButton.textContent);
        const isSelected = quantity > 0;
        removeButton.hidden = !isSelected;
        card.classList.toggle("pizza-selected", isSelected);
    }

    updatePizzaCardSelection();

    plusButton.addEventListener("click", function(){
        let quantity = Number(quantityButton.textContent);
        quantity++;
        quantityButton.textContent = quantity;
        updatePizzaCardSelection();
        savePizzaSelections();
    });

    removeButton.addEventListener("click", function() {
        quantityButton.textContent = "0";
        updatePizzaCardSelection();
        savePizzaSelections();
    });
});
// Select all side cards
const sideCards = document.querySelectorAll(
    '.make[data-type="side"]'
);

// Add click events to each side
sideCards.forEach(function(card) {

    const plusButton = card.querySelector(".plus");
    const minusButton = card.querySelector(".minus");
    const quantityButton = card.querySelector(".quantity");

    plusButton.addEventListener("click", function() {

        let quantity = Number(quantityButton.textContent);

        quantity++;

        quantityButton.textContent = quantity;

        saveSideSelections();
    });

    minusButton.addEventListener("click", function() {

        let quantity = Number(quantityButton.textContent);

        if (quantity > 0) {
            quantity--;
        }

        quantityButton.textContent = quantity;

        saveSideSelections();
    });

});
const drinkCards = document.querySelectorAll(
    '.make[data-type="drink"]'
);


function saveSideSelections() {

    const selectedSides = [];

    sideCards.forEach(function(card) {

        const name = card.dataset.name;
        const price = Number(card.dataset.price);
        const quantity = Number(
            card.querySelector(".quantity").textContent
        );

        if (quantity > 0) {
            selectedSides.push({
                name: name,
                price: price,
                quantity: quantity,
                total: price * quantity
            });
        }
    });

    localStorage.setItem(
        "selectedSides",
        JSON.stringify(selectedSides)
    );

    console.log(selectedSides);
    updatePizzaSummary(
    JSON.parse(localStorage.getItem("selectPizzas")) || []
);
}

// Function to save all selected pizzas
function savePizzaSelections(){

    const selectPizzas = [];

    // Create an empty array
    pizzaCards.forEach(function(card){

        const name = card.dataset.name;
        const price = Number(card.dataset.price);
        const quantity = Number(card.querySelector(".quantity").textContent);

        if(quantity > 0){

            selectPizzas.push({
                name: name,
                price: price,
                quantity: quantity,
                total: price * quantity
            });

        }
    });

    // Save the selected pizzas in localStorage
    localStorage.setItem("selectPizzas", JSON.stringify(selectPizzas));

    updatePizzaSummary(selectPizzas);

    console.log(selectPizzas);
}


// Function to display selected pizzas in the order summary
function updatePizzaSummary(pizzas) {

    const orderItems = document.querySelector("#order-items");
    const emptyOrder = document.querySelector("#empty-order");
    const itemCount = document.querySelector("#item-count");
    const mealSummary = document.querySelector("#meal-summary");

    // Stop if this page doesn't have an order summary
    if (!orderItems || !emptyOrder || !itemCount) {
        return;
    }

    // Clear the previous pizza rows
    orderItems.innerHTML = "";
    if (mealSummary) {
        mealSummary.innerHTML = "";
    }
    // Get the selected meal
    const meal = JSON.parse(localStorage.getItem("selectedMeal"));
    console.log("updatePizzaSummary is running");
    console.log("Meal:", meal);
    console.log("Pizza count element:", document.querySelector("#pizza-count"));
    const pizzaCount =  document.querySelector("#pizza-count");
    if (pizzaCount){
        if(!meal){
            pizzaCount.textContent = "No meal selected";
        } else{
            pizzaCount.textContent = "1 of 1 meal selected";
        }
    }
    // Display the selected meal
    // Display the selected meal
if (meal) {

    const mealRow = document.createElement("div");
    mealRow.classList.add("summary-meal");

    let mealDescription = "";

    if (meal.name === "Solo") {
        mealDescription = "For one · 1 pizza";
    }
    else if (meal.name === "Sharing") {
        mealDescription = "For two · 2 pizzas";
    }
    else if (meal.name === "Family") {
        mealDescription = "For four · 4 pizzas";
    }

    const changeMealButton = document.querySelector("#base")
        ? `<button class="change-meal" type="button">Change</button>`
        : "";

    mealRow.innerHTML = `
        <div>
            <h3>${meal.name} Meal</h3>
            <p>${mealDescription}</p>
        </div>
        ${changeMealButton}
    `;

    if (mealSummary) {
        mealSummary.appendChild(mealRow);
    }
    const changeMealButtonElement = mealSummary && mealSummary.querySelector(".change-meal");

    if (changeMealButtonElement) {
        changeMealButtonElement.addEventListener("click", function() {
            document.querySelector("#base").scrollIntoView({
                behavior: "smooth"
            });
            updatePizzaSummary(
                JSON.parse(localStorage.getItem("selectPizzas")) || []
            );
        });
    }
}

    // Calculate the total number of pizzas
    let totalItems = 0;

    pizzas.forEach(function(pizza, index) {

        totalItems += pizza.quantity;
        

        // Create a container for the pizza
        const pizzaRow = document.createElement("div");
        pizzaRow.classList.add("summary-item");
        if (index === pizzas.length - 1) {
        pizzaRow.classList.add("last-pizza");
    }

        // Find the original pizza image
        const pizzaCard = Array.from(pizzaCards).find(function(card) {
            return card.dataset.name === pizza.name;
        });

        const pizzaImage = pizzaCard ? pizzaCard.querySelector("img").src : "";

        // Add the pizza information
        pizzaRow.innerHTML = `
            ${pizzaImage ? `<img src="${pizzaImage}" alt="${pizza.name}">` : ""}
            <div>
                <p>${pizza.name}</p>
                <small>${pizza.quantity} × 12-inch</small>
            </div>
            <p>$${pizza.total.toFixed(2)}</p>
        `;

        // Put the pizza inside the order summary
        orderItems.appendChild(pizzaRow);

    });
    // Get saved sides
    const selectedSides = JSON.parse(
        localStorage.getItem("selectedSides")
    ) || [];

    // Display each selected side
    selectedSides.forEach(function(side, index) {
        totalItems += side.quantity;

        const sideRow = document.createElement("div");
        sideRow.classList.add("summary-sides");

        if (index === selectedSides.length - 1) {
            sideRow.classList.add("last-side");
        }

        sideRow.innerHTML = `
            <div>
                <p>${side.name}</p>
                <small>${side.quantity} × $${side.price}</small>
            </div>
            <p>$${side.total.toFixed(2)}</p>
        `;

        orderItems.appendChild(sideRow);

    });
    // Get selected drinks
    const selectedDrinks = JSON.parse(
        localStorage.getItem("selectedDrinks")
    ) || [];//if nothing is saved use an empty array

    // Display selected drinks
    selectedDrinks.forEach(function(drink) {
        totalItems += drink.quantity;
        const drinkRow = document.createElement("div");
        drinkRow.classList.add("summary-item");

        drinkRow.innerHTML = `
            <div>
                <h3>${drink.name}</h3>
                <p>${drink.size} × ${drink.quantity}</p>
            </div>
            <p>$${getDrinkTotal(drink).toFixed(2)}</p>
        `;

        orderItems.appendChild(drinkRow);
    });
    // Update the item count
    itemCount.textContent = totalItems + " items";

    // Show or hide the empty-order message
    const hasOrderItems =
        Boolean(meal) ||
        pizzas.length > 0 ||
        selectedSides.length > 0 ||
        selectedDrinks.length > 0;
    emptyOrder.style.display = hasOrderItems ? "none" : "block";
    const checkoutButton = document.querySelector("#go-to-checkout");
    if (checkoutButton) {
        const missingPreferences = getMissingPizzaPreferences();
        const hasRequiredPreferences = missingPreferences.length === 0;
        checkoutButton.disabled = !hasOrderItems || !hasRequiredPreferences;
        const preferenceHelp = document.querySelector("#preference-help");
        if (preferenceHelp) {
            preferenceHelp.hidden = missingPreferences.length === 0;
            if (missingPreferences.length > 0) {
                preferenceHelp.textContent =
                    "To continue to checkout, choose one option for " +
                    formatPreferenceList(missingPreferences) + ".";
            }
        }

        const checkoutHint = document.querySelector("#checkout-hint");
        if (checkoutHint) {
            if (!hasOrderItems) {
                checkoutHint.textContent = "Choose from our pizzas, sides, and drinks to build your order.";
            } else if (!hasRequiredPreferences) {
                checkoutHint.textContent =
                    "Checkout is locked until you choose one option for " +
                    formatPreferenceList(missingPreferences) + ".";
            } else {
                checkoutHint.textContent = "Your order is ready for checkout.";
            }
            checkoutHint.classList.toggle("checkout-blocked", !hasOrderItems || !hasRequiredPreferences);
        }
    }
    const subtotalAmount = document.querySelector("#subtotal");

    if (subtotalAmount) {
        const subtotal = calculateSubtotal(pizzas);

        subtotalAmount.textContent = "$" + subtotal.toFixed(2);
    }
}
function calculateSubtotal(pizzas) {

    // Get the selected meal
    const meal = JSON.parse(localStorage.getItem("selectedMeal"));

    // Start with the meal price
    let subtotal = meal ? meal.price : 0;

    // Find how many pizzas the meal includes
    let includedPizzas = 0;

    if (meal) {
        if (meal.name === "Solo") {
            includedPizzas = 1;
        } 
        else if (meal.name === "Sharing") {
            includedPizzas = 2;
        } 
        else if (meal.name === "Family") {
            includedPizzas = 4;
        }
    }

    // Calculate pizza prices
    pizzas.forEach(function(pizza) {

        // How many pizzas are covered by the meal?
        const covered = Math.min(
            pizza.quantity,
            includedPizzas
        );

        // Reduce the remaining included pizzas
        includedPizzas -= covered;

        // Remaining pizzas are charged at full price
        const extra = pizza.quantity - covered;

        // Premium pizza upgrade costs $14 less than its full price
        const upgradePrice = Math.max(0, pizza.price - 14);

        subtotal += covered * upgradePrice;
        subtotal += extra * pizza.price;
    });
    // Add the selected sides
    const selectedSides = JSON.parse(
        localStorage.getItem("selectedSides")
    ) || [];

    selectedSides.forEach(function(side) {
        subtotal += side.total;
    });
    const selectedDrinks= JSON.parse(
        localStorage.getItem("selectedDrinks")
    )|| [];
    selectedDrinks.forEach(function(drink){
        subtotal += getDrinkTotal(drink);
    })
    return subtotal;
}

function getDrinkTotal(drink) {
    const quantity = Number(drink.quantity);
    let price = Number(drink.price);

    if (!Number.isFinite(price) || price <= 0) {
        const card = Array.from(drinkCards).find(function(card) {
            return card.dataset.name === drink.name;
        });
        const sizeButton = card && Array.from(card.querySelectorAll(".ml button")).find(function(button) {
            return button.dataset.size === drink.size;
        });
        price = Number(sizeButton && sizeButton.dataset.price);
    }

    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(quantity) || quantity < 0) {
        throw new Error("Invalid drink pricing data for " + drink.name);
    }

    return price * quantity;
}

// Load saved pizzas when the page opens
updatePizzaSummary(
    JSON.parse(localStorage.getItem("selectPizzas")) || []
);
//order progress navigation
const steps= document.querySelectorAll(".typ");
steps.forEach(function(button){
    button.addEventListener("click", function(){
        //get  the section  name
        const targetId = button.dataset.target;
        //find the section
        const targetSection = document.getElementById(targetId);
        if(!targetSection) return;
        //remove active class from all  buttons
        steps.forEach(function(step){
            step.classList.remove("active");
        });
        //activate the clicked button
        button.classList.add("active");
        //scroll to the selected section
        targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});
const sectionIds = ["base", "pizza", "sides", "drinks"];
window.addEventListener("scroll", function(){
    let currentSection = "";
    sectionIds.forEach(function(id){
        const section = document.getElementById(id);
        if(section&& section.getBoundingClientRect().top<=150){
            currentSection = id;
        }
    });
    steps.forEach(function(button){
        button.classList.remove("active");
        if(button.dataset.target === currentSection){
            button.classList.add("active");
        }
    });
});
const preferenceGroups = document.querySelectorAll(".cheese");
preferenceGroups.forEach(function(group){
    const buttons = group.querySelectorAll("button");
    buttons.forEach(function(button){
        button.addEventListener("click", function(){
            buttons.forEach(function(btn){
                btn.classList.remove("active");
            });
            button.classList.add("active");
            updatePizzaSummary(
                JSON.parse(localStorage.getItem("selectPizzas")) || []
            );
        })
    })
})

// Block A: size buttons (the cleaned-up one you just pasted)
drinkCards.forEach(function(card) {
    const sizeButtons = card.querySelectorAll(".ml button");
    sizeButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            sizeButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });
            button.classList.add("active");
            saveDrinkSelection();
        });
    });
});

// Block B: drink + and - buttons (NEW, paste here)
drinkCards.forEach(function(card) {

    const plusButton = card.querySelector(".plus");
    const minusButton = card.querySelector(".minus");
    const quantityButton = card.querySelector(".quantity");

    plusButton.addEventListener("click", function() {

        // If no size is chosen yet, choose the first one (350ml)
        if (!card.querySelector(".ml button.active")) {
            card.querySelector(".ml button").classList.add("active");
        }

        quantityButton.textContent = Number(quantityButton.textContent) + 1;
        saveDrinkSelection();
    });

    minusButton.addEventListener("click", function() {

        let quantity = Number(quantityButton.textContent);

        if (quantity > 0) {
            quantity--;
        }

        quantityButton.textContent = quantity;
        saveDrinkSelection();
    });
});

// Then your existing function
function saveDrinkSelection() {

    // Start with an empty list
    const selectedDrinks = [];

    drinkCards.forEach(function(card) {

        // The size button that currently has the "active" class (or null)
        const selectedSize = card.querySelector(".ml button.active");

        const name = card.dataset.name;
        const quantity = Number(card.querySelector(".quantity").textContent);

        // Only save a drink that has a size AND a quantity above 0
        if (selectedSize && quantity > 0) {

            // The price lives on the size button, not on the card
            const price = Number(selectedSize.dataset.price);

            selectedDrinks.push({
                name: name,
                size: selectedSize.dataset.size,
                price: price,
                quantity: quantity,
                total: price * quantity
            });
        }
    });

    // localStorage only stores text, so convert the array to a string first
    localStorage.setItem("selectedDrinks", JSON.stringify(selectedDrinks));

    // Refresh the sidebar and subtotal
    updatePizzaSummary(
        JSON.parse(localStorage.getItem("selectPizzas")) || []
    );
}