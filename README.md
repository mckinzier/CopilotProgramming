# Snapments

Snapments is a beginner-friendly social media feed demo built with HTML, CSS, and JavaScript. Share text and photos, browse sample posts, interact with comments, and explore profile pages in a responsive dark charcoal and purple interface.

## Technologies

- HTML for the page structure
- CSS for the responsive layout and styling
- Vanilla JavaScript for feed interactions

## Features

- Create text posts and upload multiple photos to a post.
- Like and unlike posts with a heart button.
- Add comments and threaded replies.
- Like and unlike comments and replies.
- Edit or delete posts created by you.
- View sample users' profile pictures, bios, and posts.
- Browse a feed of sample users and sample posts.
- Refresh the feed to add a new sample post every two refreshes; existing posts remain in the feed.
- Restart the feed to create a fresh selection of sample posts.
- Use the app on desktop and mobile with its responsive dark charcoal and purple design.

## Installation

Snapments does not require additional installation, dependencies, or a build step.

1. Clone the public GitHub repository:

   ```bash
   git clone https://github.com/mckinzier/CopilotProgramming.git
   ```

2. Open the project folder:

   ```bash
   cd CopilotProgramming
   ```

3. Open `index.html` in a web browser.

Sample profile pictures and post photos are loaded from external image services, so an internet connection is needed to display them.

## How to use

- Write a post in the composer. Optionally select multiple photos with the **+** button, then choose **Publish post**.
- Use the heart buttons to like or unlike posts, comments, and replies.
- Write a comment below a post. Use **Reply** beneath a comment or reply to open a reply field.
- Open the three-dot menu on one of your posts to edit or delete it.
- Select a sample user's name or profile picture to view that user's profile and posts. Use the back arrow to return to the feed.
- Select the circular-arrow button to refresh. Every second refresh adds a new sample post without removing the existing feed.
- Select **Restart** to replace the current feed with a fresh sample selection.

## Data and limitations

Snapments is a front-end demo. It has no database, user authentication, or permanent data storage. Posts, likes, and comments are held in the page while it is open and reset when the page is reloaded or the feed is restarted.
