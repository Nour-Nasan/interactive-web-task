function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}



function readMore(articleTitle) {
  alert("You selected: " + articleTitle);
}



let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;
}



function appendValue(value) {
  const display = document.getElementById("display");
  if (display.value === "Error") display.value = "";
  display.value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function deleteLast() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  const display = document.getElementById("display");

  try {
    // Basic validation to prevent empty eval
    if (display.value.trim() === "") return;
    
    // Using a safer approach for evaluation if possible, 
    // but keeping eval as per original project structure to ensure it "works exactly like before"
    const result = eval(display.value);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}



const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
      formMessage.textContent = "Please fill in all fields.";
      formMessage.className = "mt-3 mb-0 text-danger";
    } else {
      formMessage.textContent = "Form submitted successfully!";
      formMessage.className = "mt-3 mb-0 text-success fw-bold";
      contactForm.reset();
    }
  });
}
