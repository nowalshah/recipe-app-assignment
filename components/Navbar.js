import Link from "next/link";

// Navigation bar component
export default function Navbar() {
  return (
    <nav className="nav">
      <Link href="/">Home</Link>
      <Link href="/recipes">Recipes</Link>
      <Link href="/add">Add Recipe</Link>
      <Link href="/trending">Trending</Link>
    </nav>
  );
}
