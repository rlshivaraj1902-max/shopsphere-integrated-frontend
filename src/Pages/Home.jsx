import { Link } from "react-router-dom";
export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div>
          <p className="eyebrow">SHOPSPHERE</p>
          <h1>welcome to shopsphere, Grab new hot deals.</h1>
          <Link className="hero-button" to="/Product">
            Shop Products →
          </Link>
        </div>
      </section>
    </main>
  );
}
