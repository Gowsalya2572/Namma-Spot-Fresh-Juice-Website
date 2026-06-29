const juiceSelect = document.querySelector("#juiceSelect");
const sizeSelect = document.querySelector("#sizeSelect");
const quantityInput = document.querySelector("#quantityInput");
const orderTotal = document.querySelector("#orderTotal");
const orderForm = document.querySelector("#orderForm");
const formMessage = document.querySelector("#formMessage");

function updateTotal() {
  const juicePrice = Number(juiceSelect.value);
  const sizePrice = Number(sizeSelect.value);
  const quantity = Number(quantityInput.value || 1);
  const total = (juicePrice + sizePrice) * quantity;

  orderTotal.textContent = `Rs. ${total}`;
}

[juiceSelect, sizeSelect, quantityInput].forEach((field) => {
  field.addEventListener("input", updateTotal);
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(orderForm);
  const name = formData.get("name");

  formMessage.textContent = `Thanks, ${name}. Your order has been noted.`;
  orderForm.reset();
  updateTotal();
});

updateTotal();
