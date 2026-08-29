import { Link } from "react-router-dom";
export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div>
          <p className="eyebrow">SHOPSPHERE</p>
          <h1>Your React storefront, now connected to the real backend.</h1>
          <p>
            Browse backend products, use a server-side cart, checkout, and view
            your orders.
          </p>
          <Link className="hero-button" to="/Product">
            Shop Products →
          </Link>
        </div>
      </section>
    </main>
  );
}
