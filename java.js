const steps = document.querySelectorAll(".step");
const progressBar = document.getElementById("progressBar");
const title = document.getElementById("sectionTitle");

let currentStep = 0;

function updateUI() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });

  let percent = ((currentStep + 1) / steps.length) * 100;
  progressBar.style.width = percent + "%";

  title.innerText = steps[currentStep].innerText;
}

function nextStep() {
  if (currentStep < steps.length - 1) {
    currentStep++;
    updateUI();
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    updateUI();
  }
}

steps.forEach((step, index) => {
  step.addEventListener("click", () => {
    currentStep = index;
    updateUI();
  });
});

const form = document.getElementById("mainForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const inputs = form.querySelectorAll("input");

  inputs.forEach(input => {

    input.classList.remove("is-valid", "is-invalid");

    if (!input.checkValidity()) {
      input.classList.add("is-invalid");
      isValid = false;
    } else {
      input.classList.add("is-valid");
    }
  });

  if (isValid) {
    alert("Form submitted successfully ✅");

    nextStep();

    form.reset();
    inputs.forEach(i => i.classList.remove("is-valid"));
  }
});
