import { Link, useParams } from "react-router";
import { recipes } from "../data/recipes";

export default function RecipeDetail() {
  const { id } = useParams();

  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return (
      <section>
        <h2>Recipe Not Found</h2>
        <Link to="/gallery">Back to Gallery</Link>
      </section>
    );
  }

  return (
    <section className="recipe-detail">
      <img src={recipe.image} alt={recipe.title} />

      <h2>{recipe.title}</h2>

      <p>{recipe.description}</p>

      <h3>Cooking Instructions</h3>

      <p>
        Cooking instructions will be added here.
      </p>

      <Link to="/gallery">Back to Gallery</Link>
    </section>
  );
}
