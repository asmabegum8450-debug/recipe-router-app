import { Link } from "react-router";

export default function Home() {
  return (
    <section className="home">
      <h2>Welcome to the Recipe Gallery</h2>

      <p>
        Explore recipes using React Router.
      </p>

      <Link className="button" to="/gallery">
        View Gallery
      </Link>
    </section>
  );
}
