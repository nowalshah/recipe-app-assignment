import Navbar from "../components/Navbar";
import RecipeList from "../components/RecipeList";

// Page to display all recipes
export default function Recipes({ recipes }) {
  return (
    <>
      <Navbar />
      {/* Passing recipe data as props */}
      <RecipeList recipes={recipes} />
    </>
  );
}