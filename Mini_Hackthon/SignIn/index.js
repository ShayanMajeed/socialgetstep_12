let currentUser = null;
let posts = [];


const loginForm = document.getElementById("login-form");
const loginSection = document.getElementById("login-section");

// Dummy Profile Data
let userProfile = {
  name: "John Doe",
  bio: "This is my bio.",
  profilePicture: "https://via.placeholder.com/150"
};


// Handle login form submission
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;


  // Simple validation (in real-world, backend would handle this)
  if (username && password) {
    currentUser = username;
    window.location.replace("../post/index.html")
  } else {
    alert("Please enter a username and password.");
  }
});
