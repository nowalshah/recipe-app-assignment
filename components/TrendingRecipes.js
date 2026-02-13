import RecipeCard from "./RecipeCard";

// Component to display only trending recipes
export default function TrendingRecipes({ recipes }) {

  // Filter recipes where trending is true
  const trendingRecipes = recipes.filter(recipe => recipe.trending);

  return (
    <div>
      <h2>Trending Recipes</h2>

      {/* Conditional rendering */}
      {trendingRecipes.length === 0 ? (
        <p>No trending recipes yet.</p>
      ) : (
        trendingRecipes.slice(0, 3).map((recipe, index) => (
          <RecipeCard
            key={index}
            title={recipe.title}
            description={recipe.description}
          />
        ))
      )}
    </div>
  );
}