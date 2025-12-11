// General site script (optional small features)

// Example: simple welcome message in console
console.log("Welcome to the News Portal!");

// Example: Dark mode toggle (if you later add a button with id 'toggleTheme')
const toggleBtn = document.getElementById("toggleTheme");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}
