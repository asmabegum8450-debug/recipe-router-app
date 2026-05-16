import { Link } from "react-router";
import { recipes } from "../data/recipes";

export default function Gallery() {
  return (
    <section>
      <h2>Recipe Gallery</h2>

      <div className="gallery-grid">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/recipe/${recipe.id}`}
            className="recipe-card"
          >
            <img src={recipe.image} alt={recipe.title} />
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
