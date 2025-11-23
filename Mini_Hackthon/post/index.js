let currentUser = "JohnDoe";  // Example user, you can dynamically set this
let posts = [];

const postContent = document.getElementById("post-content");
const postImage = document.getElementById("post-image");
const imageUrlInput = document.getElementById("image-url");
const createPostButton = document.getElementById("create-post-btn");
const postsContainer = document.getElementById("posts");

// header
function showPostsPage(){
  window.location.replace("")
}
function showProfilePage(){
  window.location.replace("../profile/index.html")
}
function logout(){
    window.location.replace("../SignIn/index.html")
}

// Check if any field is filled, if so, enable the Post button
function checkFields() {
  const content = postContent.value.trim();
  const imageFile = postImage.files[0];
  const imageUrl = imageUrlInput.value.trim();

  // If any field has value (content, image file or URL), enable Post button
  if (content || imageFile || imageUrl) {
    createPostButton.disabled = false; // Enable button
  } else {
    createPostButton.disabled = true; // Disable button if no input
  }
}

// Create a new post
function createPost() {
  const content = postContent.value;  // Get the text content
  const imageFile = postImage.files[0];  // Get the selected image file
  const imageUrl = imageUrlInput.value;  // Get the image URL input

  let imageBase64 = null;

  // If an image is selected, read it as a base64 URL
  if (imageFile) {
    const reader = new FileReader();
    reader.onloadend = function() {
      imageBase64 = reader.result;  // Store the base64 image URL
      savePost(content, imageBase64, imageUrl);  // Save the post with image
    };
    reader.readAsDataURL(imageFile);  // Read the file as a base64 string
  } else {
    savePost(content, imageBase64, imageUrl);  // Save the post without image
  }
}

// Function to save the post to the posts array
function savePost(content, imageBase64, imageUrl) {
  const post = {
    id: Date.now(),
    content: content,
    image: imageBase64 || imageUrl || null,  // Save base64 image or URL
    likes: 0,
    user: currentUser,
  };

  posts.push(post);  // Add the post to the posts array

  // Clear the input fields after posting
  postContent.value = "";
  postImage.value = "";
  imageUrlInput.value = "";

  // Disable the Post button again after posting
  createPostButton.disabled = true;

  loadPosts();  // Reload and display the updated posts
}

// Function to load and display all posts
function loadPosts() {
  postsContainer.innerHTML = "";  // Clear current posts

  posts.forEach((post) => {
    const postElement = document.createElement("div");
    postElement.classList.add("bg-white", "p-4", "rounded", "shadow-md", "mb-4");

    // Add content and image (if available)
    postElement.innerHTML = `
      <div class="text-xl font-bold">${post.user}</div>
      <p class="text-gray-600">${post.content}</p>
      ${post.image ? `<img src="${post.image}" alt="Post Image" class="mt-4 w-full rounded-md">` : ''}
      <div class="flex items-center justify-between mt-2">
        <button class="text-blue-500" onclick="likePost(${post.id})">Like (${post.likes})</button>
      </div>
    `;
    
    postsContainer.appendChild(postElement);  // Add the post to the container
  });
}

// Function to handle liking a post
function likePost(postId) {
  const post = posts.find(p => p.id === postId);
  if (post) {
    post.likes++; // Increment the like count
    loadPosts();  // Reload posts to reflect updated like count
  }
}
