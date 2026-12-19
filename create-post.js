const serverUrl = 'https://jsonplaceholder.typicode.com/posts';
const postData = {
    userId: 1,
    title: "This is my first post.",
    body: "This is my first post using coalition technologies javascript assessment"
}
// add excerpt of 20 chars of body
postData.excerpt = postData.body.slice(0, 20);

// call createPost function with postData
createPost(postData);

/**
 * Create a new post using json placeholder api
 * 
 * @author M Nabeel Arshad
 * @param {Object} postData - The data of the post to create.
 * @return {Promise<void>}
 */
async function createPost(postData) {
    try{
        const response = await fetch(
            serverUrl,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(postData)
            }
        );
        if (!response.ok) {
            throw new Error(`Unable to create post. HTTP status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch(error) {
        // display error in console
        console.error(error);
    }
}
