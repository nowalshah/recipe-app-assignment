import Navbar from "../components/Navbar";
import TrendingRecipes from "../components/TrendingRecipes";

// Page to display only trending recipes
export default function Trending({ recipes }) {
  return (
    <>
      <Navbar />
      <TrendingRecipes recipes={recipes} />
    </>
  );
}