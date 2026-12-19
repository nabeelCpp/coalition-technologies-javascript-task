`Javascript Assessment`

for task1: run 'node create-post' and it will create post with post data i prepared in side create-post.js file.

for task2: run 'node fetch-post-comments' and it will fetch post id 50 and its relevant comments, merge post and comments inside an object and console log it in window.

for task3: i created 2 files for it, 1 is update-post.html and other is update-post.js. open the file update-post.html in browser to see it in action.
There were plenty of options to run ajax, but i used Native Javascript Fetch API, because there is no need to install any dependency for this, there are other options like jquery Ajax, axios etc but i would have to use cdns or packages to install the first in my environment and use them. So i used built in fetch api which easy to use without any dependency and it works perfectly for communicating with api servers. I used it following reasons:

- No external dependencies
- Clean and readable code using async/await makes asynchronous operations easier to read, understand and maintain.
- Promise-based architecture
- Error handling using try/catch, response.ok and other exceptions
- JSON support
- Lightweight implementation


An active internet connection is required for all three tasks.