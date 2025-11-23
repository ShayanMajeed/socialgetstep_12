let currentUser = null;
let posts = [];

const signupForm = document.getElementById("signup-form");
const signupSection = document.getElementById("signup-section");

// Dummy Profile Data
let userProfile = {
  name: "John Doe",
  bio: "This is my bio.",
  profilePicture: "https://via.placeholder.com/150"
};


// Handle signup form submission
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const Firstname = document.getElementById("signup-username").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  
  if (Firstname && email && password) {
    alert("Signup successful!");
    window.location.replace('../profile/index.html');  
  } else {
    alert("Please fill in all fields.");
  }
});
