# Interactive Personal Blog Platform

## Project Description

The Interactive Personal Blog Platform is a client-side web application built with HTML, CSS, and JavaScript. The application allows users to create, edit, view, and delete blog posts directly in their browser. All post data is stored using localStorage, which allows posts to remain available even after the page is refreshed or reopened. The project demonstrates the use of DOM manipulation, event handling, form validation, dynamic rendering, and browser storage.

## How to Run the Application

1. Download or clone the project files.
2. Open the project folder in Visual Studio Code or another code editor.
3. Open the `index.html` file in a web browser, or use the Live Server extension in Visual Studio Code.
4. Create, edit, and delete blog posts using the form provided.
5. Refresh the page to verify that posts are saved and loaded from localStorage.

## Reflection

During the development of this project, one of the main challenges was implementing both the create and edit functionality using the same form. It was important to track which post was being edited without creating duplicate posts. To solve this, I used a variable to store the ID of the post currently being edited and updated the existing object instead of creating a new one.

Another challenge was ensuring that all changes were saved correctly in localStorage. After every create, edit, and delete action, I updated localStorage and re-rendered the posts so the display remained synchronized with the stored data.

This project helped me strengthen my understanding of JavaScript event handling, DOM manipulation, arrays, objects, form validation, and localStorage. It also provided experience building a complete interactive web application without requiring a backend database.

## Known Issues / Features Not Implemented

### Known Issues
- Data is only stored in the browser being used.
- Clearing the browser cache or localStorage will permanently remove saved posts.
- Posts are not shared between different devices or browsers.

### Features Not Implemented
- User accounts and authentication.
- Search functionality for posts.
- Categories or tags for organizing posts.
- Text formatting options.
- Image uploads and attachments.

These features could be added in future versions of the application to improve functionality and user experience.