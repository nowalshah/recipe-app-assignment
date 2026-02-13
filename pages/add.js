import Navbar from "../components/Navbar";
import AddRecipeForm from "../components/AddRecipeForm";

// Page for adding a new recipe
export default function Add({ addRecipe }) {
  return (
    <>
      <Navbar />
      {/* Passing addRecipe function as prop */}
      <AddRecipeForm addRecipe={addRecipe} />
    </>
  );
}