
const steps = [...document.querySelectorAll(".wizard-step")];

const progressBar = document.getElementById("progress-bar");
const stepLabel = document.getElementById("step-label");
const stepCount = document.getElementById("step-count");
const previousButton = document.getElementById("previous");
const navigationInfo = document.getElementById("navigation-info");
const restartButton = document.getElementById("restart");

let currentStep = 0;

const labels = [
  "Bienvenue",
  "Installation",
  "Création du compte",
  "Retrouver la paroisse",
  "Félicitations"
];

function showStep(number) {
  if (number < 0 || number >= steps.length) return;

  currentStep = number;

  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });

  // Barre de progression
  const percentage = (currentStep / (steps.length - 1)) * 100;
  progressBar.style.width = percentage + "%";

  // Informations de progression
  stepLabel.textContent = labels[currentStep];
  navigationInfo.textContent = labels[currentStep];

  if (currentStep === 0) {
    stepCount.textContent = "Bienvenue";
  } else {
    stepCount.textContent =
      Math.min(currentStep, 4) + " / 4";
  }

  // Bouton retour
  previousButton.disabled = currentStep === 0;
  
  // Revenir en haut de la page
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Boutons de navigation
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    const nextStep = Number(button.dataset.next);
    showStep(nextStep);
  });
});

// Bouton précédent
previousButton.addEventListener("click", () => {
  showStep(currentStep - 1);
});

// Recommencer le guide
restartButton.addEventListener("click", () => {
  showStep(0);
});

// Initialisation
showStep(0);
