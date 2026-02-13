import RecipeCard from "./RecipeCard";

// Component to display all recipes
export default function RecipeList({ recipes }) {
  return (
    <div>
      <h2>Recipe List</h2>

      {/* Conditional rendering if no recipes exist */}
      {recipes.length === 0 && <p>No recipes available.</p>}

      {/* Loop through recipes and display each one */}
      {recipes.map((recipe, index) => (
        <RecipeCard
          key={index}
          title={recipe.title}
          description={recipe.description}
        />
      ))}
    </div>
  );
}