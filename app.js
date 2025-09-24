// ===================== Form Validation =====================

// Validate that name and email fields are filled in
function validateForm(name, email) {
  // If either name or email is empty, show an error message and fail validation
  if (!name || !email) {
    showMessage("Please fill in all fields with valid values.", true);
    return false; // Stop further processing
  }
  return true; // Inputs are valid
}

// ===================== Price Calculation =====================

// Calculate total price of all selected products plus delivery (if chosen)
function calculateTotal(extras, delivery) {
  let total = 0; // Running total starts at 0
  for (let i = 0; i < extras.length; i++) {
    total += extras[i].price; // Add each selected product’s price
  }
  // Add delivery fee if "delivery" option is selected
  if (delivery === "delivery") total += 50;
  return total; // Final total cost
}

// ===================== UI Updates =====================

// Display the order summary with customer details and total
function renderSummary(data) {
  const summaryDiv = document.getElementById("summary"); // Target summary container
  summaryDiv.innerHTML = `
    <h3>Order Summary</h3>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Products:</strong> ${data.products.join(", ")}</p>
    <p><strong>Total:</strong> R${data.total}</p>
  `;
}

// Show a message to the user (green for success, red for error)
function showMessage(msg, isError) {
  const messageDiv = document.getElementById("message");
  messageDiv.style.color = isError ? "red" : "green";
  messageDiv.textContent = msg;
}

// ===================== Event Handlers =====================

// Called when user clicks the "Calculate Total" button
function handleCalculate() {
  const name = document.getElementById("name").value.trim();   // Get name input
  const email = document.getElementById("email").value.trim(); // Get email input

  // Collect all checked checkboxes, store their price and label
  const extras = Array.from(document.querySelectorAll(".extra:checked"))
    .map(cb => ({ price: parseFloat(cb.dataset.price), label: cb.dataset.label }));

  // Get chosen delivery option (either "delivery" or "pickup")
  const delivery = document.querySelector("input[name='delivery']:checked").value;

  // Validate name and email
  if (!validateForm(name, email)) return;

  // Require at least one product selection
  if (extras.length === 0) {
    showMessage("Please select at least one product.", true);
    return;
  }

  // Calculate total cost and display the summary
  const total = calculateTotal(extras, delivery);
  renderSummary({ name, email, products: extras.map(e => e.label), total });

  // Show a success message
  showMessage("Calculation complete.", false);
}

// Handle the actual form submission
function handleSubmit(e) {
  e.preventDefault(); // Prevent page reload
  alert("Thank you for shopping at Wakawaka Super Market! Your order will be ready soon.");
}

// Reset form fields and clear any messages/summary
function resetForm() {
  document.getElementById("orderForm").reset();
  document.getElementById("summary").innerHTML = "";
  document.getElementById("message").textContent = "";
}

// ===================== Initialization =====================

// Wait until the DOM is ready before attaching event listeners
document.addEventListener("DOMContentLoaded", () => {
  // When the form is submitted, run handleSubmit
  document.getElementById("orderForm").addEventListener("submit", handleSubmit);
});
