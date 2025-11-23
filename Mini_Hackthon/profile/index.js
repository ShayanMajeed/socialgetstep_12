let currentUser = null;
let posts = [];

const postsSection = document.getElementById("posts-section");
const profileSection = document.getElementById("profile-section");
const postContent = document.getElementById("post-content");
const postsContainer = document.getElementById("posts");
const profilePic = document.getElementById("profile-pic");
const profileName = document.getElementById("profile-name");
const profileBio = document.getElementById("profile-bio");

function logout(){
    window.location.replace("../SignIn/index.html")
}
// Load the user's profile information
function loadProfile() {
  profilePic.src = userProfile.profilePicture;
  profileName.textContent = userProfile.name;
  profileBio.textContent = userProfile.bio;
}

// Load the user's profile information
function loadProfile() {
  profilePic.src = userProfile.profilePicture;
  profileName.textContent = userProfile.name;
  profileBio.textContent = userProfile.bio;
}

function homeBtn() {
    window.location.replace("../post/index.html")
}