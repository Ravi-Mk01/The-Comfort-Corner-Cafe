// Authentication Logic

document.addEventListener("DOMContentLoaded", () => {
  // Login Form Handler
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const rememberMe = document.getElementById("rememberMe") ? document.getElementById("rememberMe").checked : false;

      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        localStorage.setItem("active_user", JSON.stringify(user));
        // Show success alert and redirect
        showAuthAlert("success", `Welcome back, ${user.fullName}! Redirecting...`);
        setTimeout(() => {
          if (email === "admin@example.com") {
            window.location.href = "admin.html";
          } else {
            window.location.href = "index.html";
          }
        }, 1500);
      } else {
        showAuthAlert("danger", "Invalid email or password. Please try again.");
      }
    });
  }

  // Register Form Handler
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const password = document.getElementById("password").value.trim();
      const confirmPassword = document.getElementById("confirmPassword").value.trim();

      if (password !== confirmPassword) {
        showAuthAlert("danger", "Passwords do not match!");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const userExists = users.some(u => u.email === email);

      if (userExists) {
        showAuthAlert("danger", "An account with this email already exists.");
        return;
      }

      // Add new user
      const newUser = { fullName, email, phone, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      // Set active session
      localStorage.setItem("active_user", JSON.stringify(newUser));

      showAuthAlert("success", "Registration successful! Welcome to Aroma Cafe.");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    });
  }
});

function showAuthAlert(type, message) {
  const alertContainer = document.getElementById("authAlertContainer");
  if (alertContainer) {
    alertContainer.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show border-0 shadow-sm" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
  }
}
