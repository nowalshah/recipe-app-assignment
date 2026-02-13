import { useState } from "react";

// Form component to add a new recipe
export default function AddRecipeForm({ addRecipe }) {

  // State for form inputs
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Handles form submission
  function handleSubmit(e) {
    e.preventDefault();

    // Simple validation
    if (!title.trim()) {
      alert("Please enter a recipe title");
      return;
    }

    // Add new recipe using prop function
    addRecipe({
      title,
      description,
      trending: false
    });

    // Reset form fields
    setTitle("");
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Add a Recipe</h3>

      {/* Title input */}
      <input
        type="text"
        placeholder="Recipe title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Description input */}
      <textarea
        placeholder="Recipe description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Recipe</button>
    </form>
  );
}