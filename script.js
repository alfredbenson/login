document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent page refresh

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "12345") {
    alert("Login successful! 🎉");
    // Redirect to dashboard or another page
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid username or password ❌");
  }
});