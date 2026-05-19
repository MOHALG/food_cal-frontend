import { Link } from 'react-router'


function Dashboard({ user }) {
  const articles = [
    {
      title: 'What makes a balanced plate?',
      category: 'Nutrition basics',
      summary:
        'A balanced plate usually includes protein, fiber-rich vegetables, slow-digesting carbs, and healthy fats for lasting energy.',
    },
    {
      title: 'Smart snacks that keep you steady',
      category: 'Healthy habits',
      summary:
        'Pair fruit with nuts, yogurt with seeds, or hummus with fresh vegetables to stay full without feeling heavy.',
    },
    {
      title: 'Hydration and energy throughout the day',
      category: 'Wellness',
      summary:
        'Even mild dehydration can make meals feel less satisfying. Water, herbal tea, and water-rich foods all help support routine balance.',
    },
  ]

  const heroStats = [
    { label: 'Focus', value: 'Balanced meals' },
    { label: 'Routine', value: 'Daily tracking' },
    { label: 'Mood', value: 'Light and steady' },
  ]

  const featuredArticle = articles[0]
  const supportingArticles = articles.slice(1)

  return (
    <main className="dashboard-page">
      <section className="dashboard-hero">
        <div className="dashboard-copy">
          <span className="dashboard-kicker">Your wellness dashboard</span>
          <h1>Welcome {user.username}</h1>
          <p className="dashboard-intro">
            A polished space for your daily calories, meal planning, and food education. Keep your
            routine organized and discover practical nutrition ideas along the way.
          </p>

          <div className="dashboard-actions">
            <Link to="/packages" className="dashboard-action dashboard-action--primary">
              Explore packages
            </Link>
            <Link to="/meals" className="dashboard-action dashboard-action--secondary">
              View meals
            </Link>
          </div>

          <div className="dashboard-stats" aria-label="Dashboard highlights">
            {heroStats.map((stat) => (
              <div key={stat.label} className="dashboard-stat-card">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <aside className="dashboard-summary" aria-label="Daily calorie summary">
          <div className="dashboard-summary-image-wrap">
            <img
              className="dashboard-summary-image"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80"
              alt="Fresh healthy salad bowl with colorful vegetables"
            />
          </div>
          <div className="dashboard-summary-body">
            <span className="dashboard-summary-label">Daily calories</span>
            <strong>{user.calories ?? 'Not available yet'}</strong>
            <p>Track your intake and keep your nutrition goals visible in one place.</p>
          </div>
        </aside>
      </section>

      <section className="dashboard-metrics" aria-label="Quick insights">
        <article>
          <span>Meal planning</span>
          <strong>Simple and structured</strong>
          <p>Build a routine that feels easy to follow from breakfast to dinner.</p>
        </article>
        <article>
          <span>Nutrition focus</span>
          <strong>Better balance</strong>
          <p>Make everyday choices with more awareness around protein, fiber, and hydration.</p>
        </article>
        <article>
          <span>Healthy habits</span>
          <strong>Consistent progress</strong>
          <p>Small changes compound into a cleaner, more sustainable food routine.</p>
        </article>
      </section>

      <section className="dashboard-articles">
        <div className="dashboard-section-head">
          <span className="dashboard-kicker">Food and nutrition articles</span>
          <h2>Read short guides that support healthier choices.</h2>
        </div>

        <div className="dashboard-article-layout">
          <article className="dashboard-featured-article">
            <div className="dashboard-featured-image-wrap">
              <img
                className="dashboard-featured-image"
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80"
                alt="Healthy breakfast with fruit, oats, and seeds"
              />
            </div>
            <div className="dashboard-featured-copy">
              <span className="dashboard-article-category">{featuredArticle.category}</span>
              <h3>{featuredArticle.title}</h3>
              <p>{featuredArticle.summary}</p>
              <div className="dashboard-featured-meta">
                <span>Quick read</span>
                <span>3 min</span>
              </div>
            </div>
          </article>

          <div className="dashboard-article-stack">
            {supportingArticles.map((article) => (
              <article key={article.title} className="dashboard-article-card">
                <span className="dashboard-article-category">{article.category}</span>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dashboard-footer-note">
        <p>
          Use the dashboard to move between meals and packages while keeping nutrition in focus.
        </p>
      </section>
    </main>
  )
}

export default Dashboard