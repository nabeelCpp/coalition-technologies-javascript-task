const serverUrl = 'https://jsonplaceholder.typicode.com/posts/';
const postId = 50;

/**
 * Fetch a post and its comments using json placeholder api and log its data in console
 * 
 * @author M Nabeel Arshad
 * @param {number} postId - The ID of the post to fetch comments for.
 * @return {Promise<void>}
 */
async function fetchPostAndComments(postId) {
    try {
        // Fetch post and comments concurrently using Promise.all
        const [postResponse, commentsResponse] = await Promise.all([
            fetch(`${serverUrl}${postId}`),
            fetch(`${serverUrl}${postId}/comments`)
        ]);
        if (!postResponse.ok) {
            throw new Error(`Unable to fetch post. HTTP status: ${postResponse.status}`);
        }
        if (!commentsResponse.ok) {
            throw new Error(`Unable to fetch comments. HTTP status: ${commentsResponse.status}`);
        }
        const post = await postResponse.json();
        const comments = await commentsResponse.json();
        // merge it into a single object with post data and its comments
        const mergedData = {
            ...post,
            comments
        }
        console.log(mergedData);
    } catch (error) {
        console.error(error);
    }
}

fetchPostAndComments(postId);