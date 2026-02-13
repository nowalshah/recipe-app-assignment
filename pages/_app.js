import { useState } from "react";
import "../styles/globals.css";

// This is the main App component that wraps all pages
export default function App({ Component, pageProps }) {

 // Global state to store all recipes
  const [recipes, setRecipes] = useState([
    { title: "Pasta", description: "Simple tomato pasta", trending: true },
    { title: "Pancakes", description: "Easy breakfast", trending: true },
    { title: "Fried Rice", description: "Quick rice meal", trending: false },
    { title: "Salad", description: "Healthy veggies", trending: false }
  ]);

  // Function to add a new recipe to the list
  function addRecipe(newRecipe) {
    setRecipes([...recipes, newRecipe]);
  }

  return (
    <Component
      {...pageProps}
      recipes={recipes}   // Passing recipes as props
      addRecipe={addRecipe}     // Passing add function as props
    />
  );
}