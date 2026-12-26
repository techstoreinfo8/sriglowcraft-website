
import './App.css'

const products = [
  {
    name: 'Concrete Candle Holder',
    category: 'HANDCRAFTED CANDLEWARE',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=700',
  },
  {
    name: 'Minimalist Home Decor',
    category: 'MODERN HOME DECOR',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700',
  },
  {
    name: 'Decorative Living Collection',
    category: 'TIMELESS DECOR',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700',
  },
]

function App() {
  return (
    <div className="website">

      <div className="announcement">
        HANDCRAFTED WITH LOVE · MADE FOR BEAUTIFUL SPACES
      </div>

      <header className="navbar">
        <a href="#home" className="brand">
          SriGlowCraft
          <span>HANDMADE HOME DECOR</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Contact</a>
          <a
  href="https://www.instagram.com/sriglowcraft/"
  target="_blank"
  rel="noopener noreferrer"
>
  Instagram
</a>
          <a
  href="https://www.facebook.com/profile.php?id=61597840300221"
  target="_blank"
  rel="noopener noreferrer"
>
  Facebook
</a>
        </nav>

        <a href="#collection" className="nav-button">
          EXPLORE COLLECTION
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">THE ART OF HANDMADE LIVING</p>

            <h1>
              Beauty in
              <br />
              Every <em>Detail.</em>
            </h1>

            <p className="hero-description">
              Thoughtfully handcrafted candle stands and
              home decor pieces that bring warmth,
              elegance and personality into your space.
            </p>

            <a href="#collection" className="primary-button">
              DISCOVER OUR COLLECTION →
            </a>

            <p className="hero-note">
              Designed with care. Crafted by hand.
            </p>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1200"
              alt="Elegant candle arrangement"
            />
            <div className="image-caption">
              <span>THE SIGNATURE COLLECTION</span>
              <span>01 / SGC</span>
            </div>
          </div>
        </section>

        <section className="intro">
          <p className="eyebrow">A LITTLE MORE BEAUTY</p>
          <h2>
            Objects with purpose.
            <br />
            <em>Made with feeling.</em>
          </h2>
          <p>
            We believe the little details make a house feel
            like home. Every SriGlowCraft creation is
            inspired by simplicity, creativity and the
            beauty of handmade craftsmanship.
          </p>
        </section>

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOUR SPACE</p>
              <h2>Our Collection</h2>
            </div>
            <span>HANDMADE · TIMELESS · UNIQUE</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <p className="product-category">
                  {product.category}
                </p>
                <h3>{product.name}</h3>
                <a href="#contact">ENQUIRE ABOUT THIS PIECE →</a>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="about">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000"
              alt="Warm minimalist home interior"
            />
          </div>

          <div className="story-content">
            <p className="eyebrow">OUR LITTLE STORY</p>
            <h2>
              Handmade is
              <br />
              <em>heartmade.</em>
            </h2>
            <p>
              SriGlowCraft is a creative journey built around
              the charm of handmade home decor.
            </p>
            <p>
              From thoughtful designs to carefully crafted
              details, we aim to create pieces that make
              everyday spaces feel special.
            </p>
            <a href="#contact" className="text-link">
              GET TO KNOW US →
            </a>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>
            Something beautiful
            <br />
            <em>starts here.</em>
          </h2>
          <p>
            Interested in our handmade creations?
            We'd love to hear from you.
          </p>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            FOLLOW US ON INSTAGRAM →
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
  <img
    src="/sriglowcraft-logo.webp.png"
    alt="SriGlowCraft - Crafted by Hand, Made to Glow"
    className="brand-logo"
  />
</a>
        <p>Handcrafted with love. Made for your home.</p>
        <span>© 2026 SriGlowCraft. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default App
