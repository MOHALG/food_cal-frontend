import React from 'react'
import { Link } from 'react-router'

function Homepage() {
  const testimonials = [
    {
      name: 'Maya R.',
      role: 'Busy parent',
      quote:
        'The clean layout made it easy to start tracking meals without feeling overwhelmed. It feels calm, premium, and practical.',
    },
    {
      name: 'Jordan P.',
      role: 'Fitness coach',
      quote:
        'I like how the page highlights balance, not just numbers. The design makes healthy habits feel approachable.',
    },
    {
      name: 'Alyssa T.',
      role: 'Meal prep fan',
      quote:
        'The new homepage looks like a modern wellness brand. The section flow makes the app feel trustworthy right away.',
    },
  ]

  const highlights = [
    'Simple calorie tracking for real routines',
    'Fresh meal ideas with a lighter, wellness-focused feel',
    'Built for people who want structure without complexity',
  ]

  const trustNotes = ['Seasonal healthy meals', 'Trusted customer reviews', 'Calorie tracking without clutter']

  return (
    <main className="homepage">
      <section className="homepage-hero">
        <div className="homepage-copy">
          <span className="homepage-kicker">Healthy food made simple</span>
          <h1>A calmer way to track healthy routines.</h1>
          <p className="homepage-intro">
            Food Cal brings calories, meals, and healthy choices into one refined homepage that
            feels calm, polished, and easy to trust.
          </p>

          <div className="homepage-actions">
            <Link to="/calories-calculator" className="homepage-primary-action">
              Get Started
            </Link>
            <a href="#reviews" className="homepage-secondary-action">
              See customer reviews
            </a>
          </div>

          <div className="homepage-trust-row" aria-label="Homepage trust notes">
            {trustNotes.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </div>

          <ul className="homepage-highlights" aria-label="Key benefits">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <aside className="homepage-card" aria-label="Preview of healthy eating dashboard">
          <div className="homepage-card-top">
            <span className="status-pill">Fresh for today</span>
            <span className="homepage-rating">4.9/5 from customers</span>
          </div>

          <div className="homepage-meal">
            <img
              className="homepage-meal-image"
              src="https://i.pinimg.com/1200x/e3/1a/72/e31a72e8a3c4166e38966db44c9ad9ba.jpg"
              alt="Healthy colorful meal bowl with fresh ingredients"
            />
            <div>
              <h2>Balanced lunch bowl</h2>
              <p>Grilled salmon, quinoa, greens, avocado, and citrus dressing.</p>
            </div>
          </div>

          <div className="homepage-metrics">
            <div>
              <strong>540</strong>
              <span>Calories</span>
            </div>
            <div>
              <strong>31g</strong>
              <span>Protein</span>
            </div>
            <div>
              <strong>12 min</strong>
              <span>Prep time</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="homepage-features">
        <div>
          <span className="section-label">Why it works</span>
          <h2>Designed with an editorial, wellness-forward feel.</h2>
        </div>

        <div className="homepage-feature-grid">
          <article>
            <h3>Quietly premium</h3>
            <p>Soft contrast, generous spacing, and a restrained palette keep the page polished.</p>
          </article>
          <article>
            <h3>Focused path</h3>
            <p>The main action stands out without overwhelming the rest of the homepage.</p>
          </article>
          <article>
            <h3>Human proof</h3>
            <p>Testimonials and small details add credibility without making the layout busy.</p>
          </article>
        </div>
      </section>

      <section className="homepage-reviews" id="reviews">
        <div className="section-heading">
          <span className="section-label">Customer reviews</span>
          <h2>What customers say about the experience</h2>
        </div>

        <div className="homepage-review-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="review-card">
              <p className="review-quote">“{testimonial.quote}”</p>
              <div className="review-meta">
                <div className="review-avatar" aria-hidden="true">
                  {testimonial.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </div>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Homepage