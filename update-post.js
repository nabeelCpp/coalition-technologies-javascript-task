const serverUrl = "https://jsonplaceholder.typicode.com/posts/";

const postId = document.getElementById("postId");
const fetchPostBtn = document.getElementById("fetchPostBtn");
const updatePostForm = document.getElementById("update-post-form");
const userId = document.getElementById("userId");
const title = document.getElementById("title");
const body = document.getElementById("body");
const customFieldsContainer = document.getElementById("customFieldsContainer");
const addCustomFieldBtn = document.getElementById("addCustomFieldBtn");
const updatePostBtn = document.getElementById("updatePostBtn");
const responseContainer = document.getElementById("responseContainer");

let currentPostId = null;

// Event listener for fetching a post by its ID
fetchPostBtn.addEventListener("click", async () => {
  const id = postId.value;
  await fetchPostById(id);
});

/**
 * Fetch Post by ID
 * @author M Nabeel Arshad
 * @param {number} id - The ID of the post to fetch.
 * @returns {Promise<void>} - A promise that resolves when the post is fetched and the form is updated.
 */
async function fetchPostById(id) {
  if (!id) return;
  fetchPostBtn.disabled = true;
  // make current post form empty
  currentPostId = null;
  userId.value = "";
  title.value = "";
  body.value = "";
  customFieldsContainer.innerHTML = "";
  updatePostForm.hidden = true;
  try {
    const response = await fetch(`${serverUrl}${id}`);
    if (!response.ok) {
      throw new Error(`Unable to fetch post. HTTP status: ${response.status}`);
    }
    const post = await response.json();
    currentPostId = post.id;
    userId.value = post.userId;
    title.value = post.title;
    body.value = post.body;
    updatePostForm.hidden = false;
    responseContainer.textContent = JSON.stringify(post, null, 2);
  } catch (error) {
    console.error("Error fetching post:", error);
    responseContainer.textContent = `Error fetching post: ${error.message}`;
  } finally {
    fetchPostBtn.disabled = false;
  }
}