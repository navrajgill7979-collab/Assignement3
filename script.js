
const products = [];
    const cart = [];

const productNameInput = document.getElementById("productName");
   const priceProductSelect = document.getElementById("priceProduct");
const productPriceInput = document.getElementById("productPrice");
 const checkoutProductSelect = document.getElementById("checkoutProduct");
const unitCountInput = document.getElementById("unitCount");
const cartList = document.getElementById("cartList");
        const receipt = document.getElementById("receipt");
const adminMessage = document.getElementById("adminMessage");

         function updateProductMenus() {
      priceProductSelect.innerHTML = "";
  checkoutProductSelect.innerHTML = "";

  products.forEach(function (product, index) {
      const priceOption = document.createElement("option");
    priceOption.value = index;
    priceOption.textContent = product.name;
         priceProductSelect.appendChild(priceOption);

    const checkoutOption = document.createElement("option");
    checkoutOption.value = index;

    const priceText = product.price === null
      ? "No price set"
      : "$" + product.price.toFixed(2) + " / unit";

    checkoutOption.textContent = product.name + " - " + priceText;
    checkoutProductSelect.appendChild(checkoutOption);
  });
}

document.getElementById("addProductButton").addEventListener("click", function () {
  const name = productNameInput.value.trim();

  if (name === "") {
    adminMessage.textContent = "Please enter a product name.";
    return;
  }

  const alreadyExists = products.some(function (product) {
    return product.name.toLowerCase() === name.toLowerCase();
  });

  if (alreadyExists) {
    adminMessage.textContent = "That product already exists.";
    return;
  }

  products.push({ name: name, price: null });
  productNameInput.value = "";
  adminMessage.textContent = "Product added.";
  updateProductMenus();
});

document.getElementById("addPriceButton").addEventListener("click", function () {
  const productIndex = Number(priceProductSelect.value);
  const price = Number(productPriceInput.value);

  if (products.length === 0) {
    adminMessage.textContent = "Add a product first.";
    return;
  }

  if (productPriceInput.value === "" || !Number.isFinite(price) || price < 0) {
    adminMessage.textContent = "Enter a valid price.";
    return;
  }

  products[productIndex].price = price;
  productPriceInput.value = "";
  adminMessage.textContent = "Price saved.";
  updateProductMenus();
});

document.querySelectorAll(".keypad button").forEach(function (button) {
  button.addEventListener("click", function () {
    unitCountInput.value = button.dataset.number;
  });
});

document.getElementById("addToCartButton").addEventListener("click", function () {
  if (products.length === 0) {
    alert("Please add a product first.");
    return;
  }

  const product = products[Number(checkoutProductSelect.value)];
  const units = Number(unitCountInput.value);

  if (!product || product.price === null) {
    alert("Set a price for this product before adding it to the cart.");
    return;
  }

  const cartItem = cart.find(function (item) {
    return item.name === product.name;
  });

  if (cartItem) {
     if (cartItem.units + units > 9) {
      alert("You can buy a maximum of 9 units of one product.");
      return;
    }
    cartItem.units += units;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      units: units
    });
  }

  unitCountInput.value = "1";
  updateCart();
});

function updateCart() {
  cartList.innerHTML = "";

  cart.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent =
      item.name + " x " + item.units +
      " = $" + (item.price * item.units).toFixed(2);
    cartList.appendChild(line);
  });
}

document.getElementById("payButton").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("The cart is empty.");
    return;
  }

  const subtotal = cart.reduce(function (sum, item) {
    return sum + item.price * item.units;
  }, 0);

  const tax = subtotal * 0.05;
  const total = subtotal + tax;
  const now = new Date();

  let receiptHTML = "<strong>Date:</strong> " +
    now.toLocaleDateString() + "<br>";
  receiptHTML += "<strong>Time:</strong> " +
    now.toLocaleTimeString() + "<br><br>";
  receiptHTML += "<table><thead><tr>" +
    "<th>Product</th><th>$/unit</th><th>Units</th><th>Price</th>" +
    "</tr></thead><tbody>";

  cart.forEach(function (item) {
    receiptHTML += "<tr><td>" + item.name + "</td>" +
      "<td>$" + item.price.toFixed(2) + "</td>" +
      "<td>" + item.units + "</td>" +
      "<td>$" + (item.price * item.units).toFixed(2) + "</td></tr>";
  });

 receiptHTML += "</tbody></table>";
  receiptHTML += '<div class="receipt-total">';
   receiptHTML += "Subtotal: $" + subtotal.toFixed(2) + "<br>";
  receiptHTML += "Tax (5%): $" + tax.toFixed(2) + "<br>";
 receiptHTML += "<strong>Amount Due: $" + total.toFixed(2) + "</strong>";
             receiptHTML += "</div>";

  receipt.innerHTML = receiptHTML;
});

document.getElementById("newTransactionButton").addEventListener("click", function () {
  cart.length = 0;
         updateCart();
  unitCountInput.value = "1";
  receipt.innerHTML = "<p>Your receipt will appear here after payment.</p>";
});