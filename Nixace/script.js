
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login successful!");
});

document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Account created successfully!");
  window.location.href = "login.html";
});
