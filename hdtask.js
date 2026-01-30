function init() {
  var getQuoteButton = document.getElementById("getQuote");
  getQuoteButton.onclick = generateQuote;

  var nameInput = document.getElementById("name");
  nameInput.onblur = validateName;
  nameInput.onfocus = clearError.bind(null, "nameError");

  var emailInput = document.getElementById("email");
  emailInput.onblur = validateEmail;
  emailInput.onfocus = clearError.bind(null, "emailError");

  var daysInput = document.getElementById("days");
  daysInput.onblur = validateDays;
  daysInput.onfocus = clearError.bind(null, "daysError");

  var carGroupInputs = document.querySelectorAll("input[name='carGroup']");
  carGroupInputs.forEach(
    (input) => (input.onchange = clearError.bind(null, "carGroupError"))
  );

  var resetButton = document.querySelector('button[type="reset"]');
  resetButton.addEventListener("click", function () {
    document.getElementById("quoteOutput").innerHTML = "";
  });
}

// Validation Functions
function validateName() {
  var name = document.getElementById("name").value.trim();
  var nameError = document.getElementById("nameError");
  nameError.textContent = "";
  if (name.length < 2 || !isNaN(name[0])) {
    nameError.textContent =
      "Name must be at least 2 characters and start with a letter.";
    return false;
  }
  return true;
}

function validateEmail() {
  var email = document.getElementById("email").value.trim();
  var emailError = document.getElementById("emailError");
  emailError.textContent = "";
  if (!email.includes("@") || email.indexOf(".") < email.indexOf("@") + 2) {
    emailError.textContent = "Enter a valid email address.";
    return false;
  }
  return true;
}

function validateDays() {
  var days = parseInt(document.getElementById("days").value);
  var daysError = document.getElementById("daysError");
  daysError.textContent = "";
  if (isNaN(days) || days <= 1) {
    daysError.textContent = "Enter a valid number of days (>1).";
    return false;
  }
  return true;
}

function validateCarGroup() {
  var carGroup = document.querySelector("input[name='carGroup']:checked");
  var carGroupError = document.getElementById("carGroupError");
  carGroupError.textContent = "";
  if (!carGroup) {
    carGroupError.textContent = "Select a car group.";
    return false;
  }
  return true;
}

// Utility Functions
function getCostPerDay(carGroup) {
  var rates = { A: 50, B: 60, C: 70 };
  return rates[carGroup] || 0;
}

function calculateTotalCost(days, costPerDay, removeExcess) {
  var baseCost = days * costPerDay;
  var discount = 0;

  if (days > 14) discount = 0.1;
  else if (days >= 10) discount = 0.05;

  baseCost -= baseCost * discount;
  var excessCost = days < 10 ? 3 : 2;
  var totalExcess = removeExcess ? days * excessCost : 0;

  return baseCost + totalExcess;
}

// Generate and Display Quote
function generateQuote() {
  if (
    !validateName() ||
    !validateEmail() ||
    !validateDays() ||
    !validateCarGroup()
  )
    return;

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var days = parseInt(document.getElementById("days").value);
  var carGroup = document.querySelector("input[name='carGroup']:checked").value;
  var removeExcess = document.getElementById("excess").checked;

  var costPerDay = getCostPerDay(carGroup);
  var totalCost = calculateTotalCost(days, costPerDay, removeExcess);

  var output =
    "Customer: " +
    name +
    "<br>" +
    "Email: " +
    email +
    "<br>" +
    "Car Group: Group " +
    carGroup +
    "<br>" +
    "Days: " +
    days +
    "<br>" +
    "Total Cost: $" +
    totalCost.toFixed(2);

  document.getElementById("quoteOutput").innerHTML = output;
}

// Clear individual error messages
function clearError(id) {
  document.getElementById(id).textContent = "";
}

// Clear all error messages
function clearErrors() {
  document
    .querySelectorAll(".error")
    .forEach((span) => (span.textContent = ""));
}

window.onload = init;
