import { useState } from 'react'
import './Contact.css'
import CafeWalk from './images/cafeWalk.jpg'

function Contact() {
    const [submitted, setSubmitted] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()
        setSubmitted(true)
        event.currentTarget.reset()
    }

    return (
        <main className="contact-page">
            <section className="contact-hero">
                <img
                    className="contact-hero__image"
                    src={CafeWalk}
                    alt="Visitors walking through a warmly lit city passage"
                />
                <div className="contact-hero__overlay" />
                <div className="contact-hero__content">
                    <p className="contact-eyebrow">We would love to hear from you</p>
                    <h1>Let's start a conversation.</h1>
                    <p>
                        Questions, celebrations or simply a hello — our door is always open.
                    </p>
                </div>
            </section>

            <section className="contact-content">
                <div className="contact-details">
                    <p className="contact-eyebrow contact-eyebrow--dark">Come find us</p>
                    <h2>There's always room at our table.</h2>
                    <p className="contact-details__intro">
                        Drop in for your morning coffee, plan a special gathering or ask us
                        anything about our menu. We'll get back to you as soon as we can.
                    </p>

                    <div className="contact-details__list">
                        <div className="contact-detail">
                            <i className="fa-solid fa-location-dot" />
                            <div>
                                <span>Visit us</span>
                                <p>Road No 18 Jubliee hills<br />Hyderabad</p>
                            </div>
                        </div>
                        <div className="contact-detail">
                            <i className="fa-solid fa-clock" />
                            <div>
                                <span>Opening hours</span>
                                <p>Monday-Friday: 7am-8pm<br />Saturday-Sunday: 8am-9pm</p>
                            </div>
                        </div>
                        <div className="contact-detail">
                            <i className="fa-solid fa-envelope" />
                            <div>
                                <span>Email us</span>
                                <p>hello@shoreandsoul.cafe</p>
                            </div>
                        </div>
                        <div className="contact-detail">
                            <i className="fa-solid fa-phone" />
                            <div>
                                <span>Call us</span>
                                <p>+91 98765 12345</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-socials" aria-label="Social media links">
                        <a href="#instagram" aria-label="Instagram">
                            <i className="fa-brands fa-instagram" />
                        </a>
                        <a href="#facebook" aria-label="Facebook">
                            <i className="fa-brands fa-facebook-f" />
                        </a>
                        <a href="#pinterest" aria-label="Pinterest">
                            <i className="fa-brands fa-pinterest-p" />
                        </a>
                    </div>
                </div>

                <div className="contact-form-wrap">
                    <p className="contact-form-wrap__label">Send a message</p>
                    <h2>How can we help?</h2>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-form__row">
                            <label>
                                <span>First name</span>
                                <input type="text" name="firstName" placeholder="Your first name" required />
                            </label>
                            <label>
                                <span>Last name</span>
                                <input type="text" name="lastName" placeholder="Your last name" required />
                            </label>
                        </div>
                        <label>
                            <span>Email address</span>
                            <input type="email" name="email" placeholder="you@example.com" required />
                        </label>
                        <label>
                            <span>What can we help with?</span>
                            <select name="topic" defaultValue="" required>
                                <option value="" disabled>Select a topic</option>
                                <option value="general">General question</option>
                                <option value="event">Event or group booking</option>
                                <option value="menu">Menu and dietary questions</option>
                                <option value="feedback">Feedback</option>
                            </select>
                        </label>
                        <label>
                            <span>Your message</span>
                            <textarea
                                name="message"
                                placeholder="Tell us a little more..."
                                rows="5"
                                required
                            />
                        </label>
                        <button type="submit">
                            Send message <i className="fa-solid fa-arrow-right" />
                        </button>
                        {submitted && (
                            <p className="contact-form__success" role="status">
                                Thank you! Your message has been received.
                            </p>
                        )}
                    </form>
                </div>
            </section>

            <section className="contact-note">
                <i className="fa-solid fa-mug-hot" />
                <div>
                    <p>Need a quick answer?</p>
                    <span>Call us during opening hours and we'll be happy to help.</span>
                </div>
                <a href="tel:+919876512345">Call +91 98765 12345</a>
            </section>
        </main>
    )
}

export default Contact
