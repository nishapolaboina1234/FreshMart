
import { Link } from "react-router-dom";
import "./Home.css";

function Home({ search = "" }) {
  return (
    <div className="fresh-home">

      {/* HERO */}
      <section className="fresh-hero">

        <div className="hero-left">
          <span className="hero-label">
            ✦ FRESHNESS REIMAGINED
          </span>

          <h1>
            Good Food.
            <br />
            <span>Good Mood.</span>
          </h1>

          <p>
            Bring home freshness, flavour and happiness.
            Your favourite foods are just one click away.
          </p>

          <div className="hero-buttons">
            <Link to="/veg" className="primary-btn">
              Start Shopping ↗
            </Link>

            <Link to="/nonveg" className="secondary-btn">
              Explore Foods
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>100%</strong>
              <span>Fresh Choices</span>
            </div>
            <div>
              <strong>Daily</strong>
              <span>New Selection</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-circle"></div>

          <img
            className="main-food-image"
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
            alt="Fresh healthy food"
          />

          <div className="floating-card floating-one">
            🥬 Fresh & Healthy
          </div>

          <div className="floating-card floating-two">
            💚 Made for You
          </div>
        </div>

        <div className="hero-number">01</div>
      </section>

      {/* CATEGORIES */}
      <section className="fresh-categories">

        <div className="section-title">
          <div>
            <span>EXPLORE MORE</span>
            <h2>Find Your Favourites.</h2>
          </div>
          <p>Everything delicious, in one place.</p>
        </div>

        <div className="fresh-category-grid">

          <Link to="/veg" className="fresh-category veg-box">
            <div className="category-info">
              <span>01 — GREEN GOODNESS</span>
              <h3>Fresh<br />Vegetables</h3>
              <p>Eat fresh. Live well.</p>
              <strong>Explore ↗</strong>
            </div>

            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600"
              alt="Vegetables"
            />
          </Link>

          <Link to="/nonveg" className="fresh-category nonveg-box">
            <div className="category-info">
              <span>02 — FOOD LOVERS</span>
              <h3>Non-Veg<br />Delights</h3>
              <p>More flavour, more joy.</p>
              <strong>Explore ↗</strong>
            </div>

            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600"
              alt="Non vegetarian food"
            />
          </Link>

        </div>
      </section>

      {/* TRENDING */}
      <section className="trending-section">
        <div className="trending-heading">
          <span>WHAT'S POPULAR</span>
          <h2>Trending Now <span>✦</span></h2>
          <p>Discover something delicious today.</p>
        </div>

        <div className="trending-grid">

          <Link to="/veg" className="trend-card">
            <img
              src="https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=500"
              alt="Fresh vegetables"
            />
            <div>
              <span>FRESH PICK</span>
              <h3>Garden Fresh Picks</h3>
              <p>Explore vegetables →</p>
            </div>
          </Link>

          <Link to="/nonveg" className="trend-card">
            <img
              src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
              alt="Chicken curry"
            />
            <div>
              <span>FOOD FAVOURITE</span>
              <h3>Delicious Specials</h3>
              <p>Explore non-veg →</p>
            </div>
          </Link>

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="fresh-banner">
        <div>
          <span>YOUR DAILY DOSE OF FRESHNESS</span>
          <h2>Make Every Meal<br />A Little More Special.</h2>
          <p>FreshMart — bringing goodness to your table.</p>
        </div>

        <Link to="/veg">Shop Collection ↗</Link>
      </section>

      {/* FOOTER */}
      <footer className="fresh-footer">
        <h2>FreshMart<span>.</span></h2>
        <p>Fresh food. Fresh life. FreshMart.</p>
        <p>© 2026 FreshMart</p>
      </footer>

    </div>
  );
}

export default Home;
