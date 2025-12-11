// Simple front-end login validation (demo only)

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (email === "" || password === "") {
      alert("Please fill in both email and password.");
      return;
    }

    // Demo only: in real projects, send data to server
    alert("Logged in successfully (demo).");
    window.location.href = "index.html";
  });
}
