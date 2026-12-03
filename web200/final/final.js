
// Pizza size object
const sizePrices = {
  Small: 10,
  Medium: 13,
  Large: 16
};
// topping cost object
const toppingRates = {
  Small: 0.75,
  Medium: 1.15,
  Large: 1.5
};
// set order as an array to allow for multiple pizzas and set subtotal to zero
let order = [];
let subtotal = 0;
// find various Id's and inputs from the html and converts them into variables
const form = document.getElementById("orderForm");
const addBtn = document.getElementById("addPizzaBtn");
const sizeInputs = document.querySelectorAll('input[name="size"]');
const crustInputs = document.querySelectorAll('input[name="crust"]');
const toppingInputs = document.querySelectorAll('input[name="toppings"]');
const rateText = document.getElementById("toppingRate");
const countSpan = document.getElementById("pizzaCount");
const itemsList = document.getElementById("orderItems");
const subtotalSpan = document.getElementById("subtotal");
const msg = document.getElementById("statusMsg");
//goes over each radio and adds a change listener

// goes through the size, takes the price and calculates the value of the toppings
// based off of what size was selected. Also keeps the value to two decimals
sizeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const chosen = document.querySelector('input[name="size"]:checked');
    if (chosen) {
      rateText.textContent = "($" + toppingRates[chosen.value].toFixed(2) + " each)";
    } else {
      rateText.textContent = "";
    }
  });
});
// finds the selected crust and size when clicked
addBtn.addEventListener("click", () => {
  const sizeEl = document.querySelector('input[name="size"]:checked');
  const crustEl = document.querySelector('input[name="crust"]:checked');
// if either are missing, displays message
  if (!sizeEl || !crustEl) {
    msg.textContent = "Choose a size and crust first.";
    return;
  }
//creates array and loops through every checkbox and pushes value into the toppings
  let toppings = [];
  for (let i = 0; i < toppingInputs.length; i++) {
    if (toppingInputs[i].checked) {
      toppings.push(toppingInputs[i].value);
    }
  }
//stores size name
  const size = sizeEl.value;
  //takes the base price + length of array * rate at which the toppings are set
  const price = sizePrices[size] + toppings.length * toppingRates[size];
//makes properties for the order object and pushes the array
  order.push({
    size: size,
    crust: crustEl.value,
    toppings: toppings,
    price: price
  });
// function clear inputs() => resets inputsand clears messages
//function show orders() => shows updated order
  clearInputs();
  msg.textContent = "";
  showOrder();
});
// function loops through each input and unchecks each box/radio
function clearInputs() {
  for (let i = 0; i < sizeInputs.length; i++) {
    sizeInputs[i].checked = false;
  }
  for (let i = 0; i < crustInputs.length; i++) {
    crustInputs[i].checked = false;
  }
  for (let i = 0; i < toppingInputs.length; i++) {
    toppingInputs[i].checked = false;
  }
  rateText.textContent = "";
}
// updates countSpan with number of pizzas
// resets total to 0 for additional pizzas
function showOrder() {
  countSpan.textContent = order.length;
  itemsList.innerHTML = "";
  subtotal = 0;
  // if order is empty, reset subtotal to 0
  if (order.length === 0) {
    itemsList.innerHTML = '<li class="emptyOrder">No Items on your Order</li>';
    subtotalSpan.textContent = "$0.00";
    return;
  }
// loops through each pizza in an order to calculate subtotal
  for (let i = 0; i < order.length; i++) {
    const pizza = order[i];
    subtotal = subtotal + pizza.price;
    // default no toppings, adds a comma if multiple toppings
    let toppingLabel = "no toppings";
    if (pizza.toppings.length > 0) {
      toppingLabel = pizza.toppings.join(", ");
    }
// creates a bit of html code
//makes a list that displays pizza size, crust, toppings, and price
//appends row to itemList
    const row = document.createElement("li");
    row.innerHTML =
      "<span>#" +
      (i + 1) +
      " " +
      pizza.size +
      " " +
      pizza.crust +
      " (" +
      toppingLabel +
      ")</span><strong>$" +
      pizza.price.toFixed(2) +
      "</strong>";
    itemsList.appendChild(row);
  }
//formats total
  subtotalSpan.textContent = "$" + subtotal.toFixed(2);
}
//event listener for submit button
form.addEventListener("submit", (event) => {
  event.preventDefault();
// prevents checkout if no pizza has been added
  if (order.length === 0) {
    msg.textContent = "Add a pizza before checking out.";
    return;
  }
// displays confermation summary
  const firstName = document.getElementById("fname").value;
  msg.textContent =
    "Thanks, " +
    firstName +
    "! " +
    order.length +
    " pizza(s) - Subtotal: $" +
    subtotal.toFixed(2);
});
