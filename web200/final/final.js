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
// goes over each radioand adds change listener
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
// loops though all the topping checkboxes and puts the checked ones into a list
function getToppings() {
  let list = [];
  for (let i = 0; i < toppingInputs.length; i++) {
    if (toppingInputs[i].checked) {
      list.push(toppingInputs[i].value);
    }
  }
  return list;
}
// loops though the order array and adds up the price of each pizza
function getSubtotal() {
  let total = 0;
  for (let i = 0; i < order.length; i++) {
    total += order[i].price;
  }
  return total;
}
// checks if first name, last name, email, and phone are missing
function checkForm(fname, lname, email, phone) {
  if (fname === "" || lname === "") {
    return "Enter your first and last name.";
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    return "Enter a valid email.";
  }
  const digits = phone.replace(/[^0-9]/g, "");
  if (digits.length < 7) {
    return "Enter a valid phone number.";
  }
  return "";
}

// finds the selected crust and size when clicked
addBtn.addEventListener("click", () => {
  const sizeEl = document.querySelector('input[name="size"]:checked');
  const crustEl = document.querySelector('input[name="crust"]:checked');

  // if either are missing, displays message
  if (!sizeEl || !crustEl) {
    msg.textContent = "Choose a size and crust first.";
    return;
  }

  const toppings = getToppings();
  //stores size name
  const size = sizeEl.value;
  //calculates price by taking the size of the pizza and multipling by the number of toppings
  const price = sizePrices[size] + toppings.length * toppingRates[size];
// properties for pizza item
  order.push({
    size: size,
    crust: crustEl.value,
    toppings: toppings,
    price: price
  });
// resets inputs, shows updated order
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

// updates countSpan with number of pizzas and recalculates subtotal
function showOrder() {
  countSpan.textContent = order.length;
  itemsList.innerHTML = "";
  subtotal = getSubtotal();
    // reset total if empty
  if (order.length === 0) {
    itemsList.innerHTML = '<li class="emptyOrder">No Items on your Order</li>';
    subtotalSpan.textContent = "$0.00";
    return;
  }

  for (let i = 0; i < order.length; i++) {
    const pizza = order[i];
    let toppingLabel = "no toppings";
    if (pizza.toppings.length > 0) {
      toppingLabel = pizza.toppings.join(", ");
    }
// creates html code that displays pizza size, crust, toppings and price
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

  subtotalSpan.textContent = "$" + subtotal.toFixed(2);
}

// shows the order and json on the page instead of calling a backend
function showReceipt(orderData) {
  const jsonText = JSON.stringify(orderData, null, 2);
  console.log(jsonText);

  receipt.textContent =
    orderData.customer.firstName + " " + orderData.customer.lastName +
    " (" + orderData.customer.email + ", " + orderData.customer.phone + ")\n" +
    "Notes: " + (orderData.comments || "None") + "\n" +
    "Total: $" + orderData.subtotal.toFixed(2) + "\n\n" ;

  receipt.style.display = "block";
  msg.textContent = "Order displayed below.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (order.length === 0) {
    msg.textContent = "Add a pizza before checking out.";
    return;
  }

  const fname = document.getElementById("fname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const comments = document.getElementById("comments").value.trim();
// validates form
  const error = checkForm(fname, lname, email, phone);
  if (error !== "") {
    msg.textContent = error;
    return;
  }

  subtotal = getSubtotal();
//builds final object
  const orderData = {
    customer: {
      firstName: fname,
      lastName: lname,
      email: email,
      phone: phone
    },
    pizzas: order,
    comments: comments,
    subtotal: Number(subtotal.toFixed(2))
  };
// subits order
  showReceipt(orderData);
});
