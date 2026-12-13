import './Home.css'
import Cafe from './images/cafe.jpg'
import CafeSoul from './images/cafeSoul.jpg'
import Sunset from './video/SunsetBeach.mp4'

const menuItems = [
  {
    name: 'Sea Salt Latte',
    description: 'Silky espresso, steamed milk and a delicate sea-salt finish.',
    price: '₹399',
  },
  {
    name: 'Morning Croissant',
    description: 'Buttery, flaky and baked fresh every morning.',
    price: '₹349',
  },
  {
    name: 'Sunset Cold Brew',
    description: 'Slow-steeped coffee with vanilla cream and orange zest.',
    price: '₹449',
  },
]

function Home() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <video
          className="home-hero__video"
          src={Sunset}
          loop
          autoPlay
          muted
          playsInline
        />
        <div className="home-hero__overlay" />
        <div className="home-hero__content">
          <p className="home-eyebrow">Coffee, bakes &amp; ocean air</p>
          <h1 id="home-title">
            Your favorite <em>moment</em>, served daily.
          </h1>
          <p className="home-hero__copy">
            Specialty coffee and fresh bakes, right where the waves meet the shore.
          </p>
          <div className="home-hero__actions">
            <a className="home-button home-button--primary" href="#menu">
              Explore the menu
            </a>
            <a className="home-button home-button--ghost" href="#story">
              Our story
            </a>
          </div>
        </div>
        <a className="home-scroll" href="#story" aria-label="Scroll to our story">
          <span>Discover</span>
          <i className="fa-solid fa-arrow-down" />
        </a>
      </section>

      <section className="home-story" id="story">
        <div className="home-story__image-wrap">
          <img
            className="home-story__image"
            src={CafeSoul}
            alt="Friends enjoying a quiet moment in a cozy cafe"
          />
          <div className="home-story__badge">
            <strong>7 years</strong>
            <span>all with love</span>
          </div>
        </div>
        <div className="home-story__content">
          <p className="home-eyebrow home-eyebrow--dark">Welcome to Shore &amp; Soul</p>
          <h2>A little corner of calm, brewed with care.</h2>
          <p>
            We started with a simple idea: create a place where good coffee,
            warm pastries and easy conversation feel at home. Every cup is
            thoughtfully prepared, every bake is made fresh, and every guest
            is welcomed like an old friend.
          </p>
          <div className="home-story__features">
            <div>
              <i className="fa-solid fa-seedling" />
              <span>Ethically sourced beans</span>
            </div>
            <div>
              <i className="fa-solid fa-wheat-awn" />
              <span>Baked fresh each day</span>
            </div>
          </div>
          <a className="home-text-link" href="#visit">
            Come say hello <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
      </section>

      <section className="home-menu" id="menu" aria-labelledby="menu-title">
        <div className="home-section-heading">
          <p className="home-eyebrow home-eyebrow--dark">Made for slow mornings</p>
          <h2 id="menu-title">A taste of our favorites</h2>
          <p>Simple ingredients, honest flavors and a little coastal magic.</p>
        </div>
        <div className="home-menu__grid">
          <article className="home-menu__feature">
            <img src={Cafe} alt="Warm cafe storefront with a cozy window" />
            <div className="home-menu__feature-content">
              <span>House favorite</span>
              <h3>The Shore &amp; Soul blend</h3>
              <p>
                Chocolate, caramel and a bright citrus finish. A smooth roast
                made for every time of day.
              </p>
              <a href="#visit">Find your favorite <i className="fa-solid fa-arrow-right" /></a>
            </div>
          </article>
          <div className="home-menu__list">
            {menuItems.map((item) => (
              <article className="home-menu__item" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <strong>{item.price}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-quote" aria-label="Customer quote">
        <i className="fa-solid fa-quote-left" />
        <blockquote>
          “The kind of place you walk into for coffee and stay for the atmosphere.”
        </blockquote>
        <p>— Vivaan, a happy local</p>
      </section>

      <section className="home-visit" id="visit">
        <div>
          <p className="home-eyebrow">Come find your new favorite spot</p>
          <h2>Stay for one cup. Leave with a story.</h2>
        </div>
        <div className="home-visit__details">
          <p><i className="fa-solid fa-clock" /> Open daily · 7am-8pm</p>
          <p><i className="fa-solid fa-location-dot" /> Road No 18 Jubliee hills</p>
        </div>
        <a className="home-button home-button--primary" href="#story">
          Plan your visit
        </a>
      </section>
    </main>
  )
}

export default Home
