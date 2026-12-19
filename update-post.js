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


// Event listener for adding a custom field
addCustomFieldBtn.addEventListener('click', function () {
    addCustomField();
});

/**
 * Add a custom field to the form.
 * @author M Nabeel Arshad
 * @returns {void}
 */
function addCustomField() {
    const fieldWrapper = document.createElement('div');
    fieldWrapper.className = 'custom-field';
    const fieldNameInput = document.createElement('input');
    fieldNameInput.className = 'custom-key';
    fieldNameInput.required = true;
    fieldNameInput.type = 'text';
    fieldNameInput.placeholder = 'Field Name';
    const fieldValueInput = document.createElement('input');
    fieldValueInput.className = 'custom-value';
    fieldValueInput.required = true;
    fieldValueInput.type = 'text';
    fieldValueInput.placeholder = 'Field Value';
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.textContent = 'Remove';
    // Event listener for removing the custom field
    removeBtn.addEventListener('click', function () {
        customFieldsContainer.removeChild(fieldWrapper);
    });
    fieldWrapper.appendChild(fieldNameInput);
    fieldWrapper.appendChild(fieldValueInput);
    fieldWrapper.appendChild(removeBtn);
    customFieldsContainer.appendChild(fieldWrapper);
}

// Event listener for updating the post
updatePostForm.addEventListener('submit', function (event) {
    event.preventDefault();
    // Collect and validate post data.
    const postData = {
        id: currentPostId,
        userId: Number(userId.value),
        title: title.value,
        body: body.value
    };
    const customFields = customFieldsContainer.querySelectorAll('.custom-field');
    for (const field of customFields) {
        const key = field.querySelector('.custom-key').value.trim();
        const value = field.querySelector('.custom-value').value;
        // Validate and append the custom property.
        if (!key) {
            alert('Custom field name cannot be empty.');
            return;
        }

        if (Object.hasOwn(postData, key)) {
            alert(`Field "${key}" already exists.`);
            return;
        }

        if (['__proto__', 'constructor', 'prototype'].includes(key)) {
            alert(`Field "${key}" is not allowed.`);
            return;
        }
        postData[key] = value;
    }
    updatePost(postData);
});

/**
 * Updates an existing post using the JSONPlaceholder API.
 * Includes standard post properties and custom fields.
 *
 * @author M Nabeel Arshad
 * @param {Object} postData - The updated post data.
 * @returns {Promise<void>}
 */
async function updatePost(postData) {
    updatePostBtn.disabled = true;
    fetchPostBtn.disabled = true;
    updatePostBtn.textContent = 'Updating...';
    try {
        const response = await fetch(`${serverUrl}${postData.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(postData)
        });
        if (!response.ok) {
            throw new Error(
                `Unable to update post. HTTP status: ${response.status}`
            );
        }
        const res = await response.json();
        responseContainer.textContent = JSON.stringify(
            res,
            null,
            2
        );
    } catch (error) {
        console.error('Error updating post:', error);
        responseContainer.textContent = `Error updating post: ${error.message}`;
    } finally {
        updatePostBtn.disabled = false;
        fetchPostBtn.disabled = false;
        updatePostBtn.textContent = 'Update Post';
    }
}