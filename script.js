function openTab(id) {
  document.querySelectorAll(".screen")
    .forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Login
function citizenLogin() {
  alert("Citizen login successful");
  openTab("citizen");
}

function adminLogin() {
  alert("Admin login successful");
  openTab("admin");
}

// Register
function registerUser() {
  alert("Registration successful");
  openTab("login");
}

// Issue
function submitIssue() {
  alert("Issue submitted successfully");
  openTab("track");
}

// Admin actions
function assignIssue() {
  alert("Issue assigned to department");
}

function updateIssue() {
  alert("Issue status updated");
}
