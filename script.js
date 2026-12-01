// Store blog posts in an array
let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];

let editingPostId = null;

// Select HTML elements
let postForm = document.getElementById("postForm");
let postTitle = document.getElementById("postTitle");
let postContent = document.getElementById("postContent");

let titleError = document.getElementById("titleError");
let contentError = document.getElementById("contentError");

let postsList = document.getElementById("postsList");
let emptyMessage = document.getElementById("emptyMessage");

let saveButton = document.getElementById("saveButton");
let cancelButton = document.getElementById("cancelButton");

let formHeading = document.getElementById("formHeading");
let formStatus = document.getElementById("formStatus");

// Save posts to localStorage
function savePosts() {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
}

// Format date
function formatDate(timestamp) {
    return new Date(timestamp).toLocaleString();
}

// Display all posts
function renderPosts() {

    postsList.innerHTML = "";

    emptyMessage.hidden = posts.length !== 0;

    posts.forEach(function(post) {

        let card = document.createElement("article");
        card.className = "post-card";

        let title = document.createElement("h3");
        title.textContent = post.title;

        let date = document.createElement("p");
        date.className = "post-date";
        date.textContent = "Last saved: " + formatDate(post.timestamp);

        let content = document.createElement("p");
        content.className = "post-content";
        content.textContent = post.content;

        let actions = document.createElement("div");
        actions.className = "post-actions";

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";
        editButton.dataset.id = post.id;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = post.id;

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(content);
        card.appendChild(actions);

        postsList.appendChild(card);

    });
}

// Validate form
function validateForm() {

    let titleValue = postTitle.value.trim();
    let contentValue = postContent.value.trim();

    titleError.textContent = titleValue
        ? ""
        : "Please enter a title for your post.";

    contentError.textContent = contentValue
        ? ""
        : "Please write some content before saving.";

    postTitle.classList.toggle("invalid", !titleValue);
    postContent.classList.toggle("invalid", !contentValue);

    postTitle.classList.toggle("valid", Boolean(titleValue));
    postContent.classList.toggle("valid", Boolean(contentValue));

    return Boolean(titleValue && contentValue);
}

// Clear validation messages
function clearValidation() {

    titleError.textContent = "";
    contentError.textContent = "";

    postTitle.classList.remove("invalid", "valid");
    postContent.classList.remove("invalid", "valid");

    formStatus.textContent = "";
}

// Reset form
function resetForm() {

    postForm.reset();

    editingPostId = null;

    formHeading.textContent = "Create a post";

    saveButton.textContent = "Publish post";

    cancelButton.hidden = true;

    clearValidation();
}

// Submit form
postForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formStatus.textContent = "";

    if (!validateForm()) {
        return;
    }

    let titleValue = postTitle.value.trim();
    let contentValue = postContent.value.trim();

    // Create new post
    if (editingPostId === null) {

        let newPost = {

            id: Date.now().toString() +
                Math.random().toString(16).slice(2),

            title: titleValue,

            content: contentValue,

            timestamp: new Date().toISOString()
        };

        posts.unshift(newPost);

        formStatus.textContent = "Your post has been published.";

    }

    // Update existing post
    else {

        posts = posts.map(function(post) {

            if (post.id === editingPostId) {

                return {

                    id: post.id,

                    title: titleValue,

                    content: contentValue,

                    timestamp: new Date().toISOString()
                };

            }

            return post;

        });

        formStatus.textContent = "Your changes have been saved.";
    }

    savePosts();

    renderPosts();

    resetForm();

});

// Edit and Delete posts
postsList.addEventListener("click", function(event) {

    let button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    let postId = button.dataset.id;

    let action = button.dataset.action;

    // Edit post
    if (action === "edit") {

        let selectedPost = posts.find(function(post) {
            return post.id === postId;
        });

        if (!selectedPost) {
            return;
        }

        postTitle.value = selectedPost.title;

        postContent.value = selectedPost.content;

        editingPostId = selectedPost.id;

        formHeading.textContent = "Edit your post";

        saveButton.textContent = "Save changes";

        cancelButton.hidden = false;

        clearValidation();

        postTitle.focus();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    // Delete post
    if (action === "delete") {

        posts = posts.filter(function(post) {
            return post.id !== postId;
        });

        savePosts();

        renderPosts();

        if (editingPostId === postId) {
            resetForm();
        }

    }

});

// Cancel editing
cancelButton.addEventListener("click", resetForm);

// Display saved posts when page loads
renderPosts();