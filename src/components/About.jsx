import './About.css'
import Cafe1 from './images/Cafe1.jpg'
import Products from './images/Products.jpg'
import CafeSoul from './images/cafeSoul.jpg'

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <img src={Cafe1} alt="Warm cafe exterior with brick walls and green details" />
        <div className="about-hero__overlay" />
        <div className="about-hero__content">
          <p className="about-eyebrow">Our story</p>
          <h1>Where every cup and feast feels like a coastal escape.</h1>
          <p>
            At Shore & Soul, the ocean isn't just a theme—it's a feeling.
            Salt air, slow mornings, deep blue calm, and the kind of warmth that
            makes you want to stay a little longer.
          </p>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-intro__heading">
          <p className="about-eyebrow about-eyebrow--dark">A little corner of the coast</p>
          <h2>Our Story</h2>
        </div>
        <div className="about-intro__copy">
          <p>
            Shore & Soul began with a simple idea: create a place that feels
            like the coast, even when the sea is far away. We wanted a cafe where
            the light feels softer, the conversations linger, and every detail—
            from the driftwood tones to the gentle hum of the room—invites you to
            slow down.
          </p>
          <p>
            What started as a small dream beside the water has grown into a
            gathering place for early risers, curious travelers, and neighbors
            who simply needed a quiet corner and a good cup of coffee.
          </p>
        </div>
      </section>

      <section className="about-feature">
        <div className="about-feature__image">
          <img src={Products} alt="Coffee, pastry and a book arranged on a cafe table" />
        </div>
        <div className="about-feature__content">
          <p className="about-eyebrow about-eyebrow--dark">Inspired by the shore</p>
          <h2>What We Serve</h2>
          <p>
            Our menu is inspired by the shore: bright, refreshing, and made with
            care. Expect thoughtfully brewed coffee, coastal-inspired specials,
            fresh-baked pastries, and drinks that feel like a holiday by the sea.
            Whether you're here for a quick espresso or a long brunch,
            everything is prepared to make your day feel a little lighter.
          </p>
          <div className="about-feature__note">
            <i className="fa-solid fa-mug-hot" />
            <span>Thoughtfully brewed. Made with care.</span>
          </div>
        </div>
      </section>

      <section className="about-space">
        <div className="about-space__content">
          <p className="about-eyebrow about-eyebrow--dark">Designed to slow you down</p>
          <h2>Our Space</h2>
          <p>
            Step inside and leave the rush behind. Our cafe is designed with the
            ocean in mind—natural textures, calm blues, warm wood, and soft light
            that moves through the room like the tide. It's a place for first
            dates and familiar faces, for journal pages and quiet conversations,
            for watching the world slow down for a while.
          </p>
        </div>
        <div className="about-space__image">
          <img src={CafeSoul} alt="Quiet cafe guests sitting in warm afternoon light" />
        </div>
      </section>

      <section className="about-values">
        <div className="about-values__heading">
          <p className="about-eyebrow">The things that matter</p>
          <h2>Our Values</h2>
        </div>
        <div className="about-values__cards">
          <article>
            <i className="fa-solid fa-leaf" />
            <h3>Good all around</h3>
            <p>
              We believe good coffee should feel good all around. That's why
              we focus on quality ingredients, thoughtful sourcing, and reducing
              waste wherever we can. We support local makers, choose reusable and
              recyclable options, and keep our seafood and produce selections
              responsible whenever possible. The ocean gives us so much—we want
              to give something back.
            </p>
          </article>
          <article>
            <i className="fa-solid fa-heart" />
            <h3>More Than a Cafe</h3>
            <p>
              We're a meeting point, a morning ritual, and a small escape
              from the everyday. Join us for seasonal specials, community
              evenings, and quiet afternoons by the window. However you find us,
              we hope you leave feeling calmer than when you arrived.
            </p>
          </article>
        </div>
      </section>

      <section className="about-visit">
        <div className="about-visit__copy">
          <p className="about-eyebrow about-eyebrow--dark">Come for the coffee</p>
          <h2>Stay for the calm.</h2>
          <p>
            Visit Shore &amp; Soul at Road No 18 Jubilee Hills—your little corner
            of the coast, right here in Hyderabad.
          </p>
          <a href="https://www.google.com/maps/search/?api=1&query=Road+No+18+Jubilee+Hills+Hyderabad" target="_blank" rel="noreferrer">
            Get directions <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
        <iframe
          title="Shore and Soul location on Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30453.413109684752!2d78.37038159370424!3d17.427299179630545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91e9a7e2cbdb%3A0x31d9dcabba8c2773!2sKARAFA!5e0!3m2!1sen!2sin!4v1797053290253!5m2!1sen!2sin"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        />
      </section>
    </main>
  )
}

export default About
