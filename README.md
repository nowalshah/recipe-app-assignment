# Recipe App – Foundations of Advanced Front-End Development

## Overview

This project was developed as part of Assignment 1 for Foundations of Advanced Front-End Development. 

The goal of this assignment was to demonstrate understanding of core front-end concepts including:

- React components
- Props
- State management using useState
- Event handling
- Conditional rendering
- Basic styling using CSS
- Next.js page routing

The application is a simple Recipe App built using React and Next.js.

---

## Features

### 1. Home Page
- Displays a welcome message.
- Introduces the purpose of the project.

### 2. Navigation Bar
- Allows navigation between:
  - Home
  - Recipes
  - Add Recipe
  - Trending

### 3. Recipes Page
- Displays a list of all recipes.
- Uses props to receive data from `_app.js`.
- Uses conditional rendering to show a message if no recipes exist.

### 4. Add Recipe Page
- Contains a form to add a new recipe.
- Uses `useState` to manage form inputs.
- Uses event handling for form submission.
- Updates the main recipe list through a function passed as a prop.
- Prevents submission if the title is empty.

### 5. Trending Page
- Filters and displays only recipes marked as trending.
- Displays only the top 3 trending recipes.
- Uses conditional rendering if no trending recipes are available.

---

## Concepts Demonstrated

### Components
The project includes multiple functional components such as:
- Navbar
- RecipeList
- RecipeCard
- AddRecipeForm
- TrendingRecipes

### Props
Props are used to:
- Pass recipes from `_app.js` to pages.
- Pass the addRecipe function to the AddRecipeForm component.
- Pass recipe details to RecipeCard.

### State Management
State is managed using `useState`:
- Global recipe list in `_app.js`
- Form input values in AddRecipeForm
- Search functionality (if included)

### Event Handling
- Form submission for adding recipes
- Input change handling for form and search
- State updates triggered by user interaction

### Conditional Rendering
- Displays messages when no recipes are available.
- Displays messages when no trending recipes exist.
- Displays search results conditionally.

---

## Technologies Used

- React
- Next.js
- JavaScript
- HTML
- CSS

---

## How to Run the Project

1. Clone the repository:
git clone <your-repository-link>


2. Install dependencies:

npm install


3. Run the development server:

npm run dev


4. Open in browser:

http://localhost:3000


---

## Conclusion

This project demonstrates foundational front-end development skills using React and Next.js. It shows proper component structure, state management, event handling, and conditional rendering in a clean and simple web application.