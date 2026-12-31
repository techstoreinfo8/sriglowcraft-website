import { useState } from 'react'
import './App.css'




const products = [
  {
    name: 'Golden Aura – Tealight Holder',
    price: 249,
    mrp: 350,
    discount: '29% off',
    stock: 2,
    category: 'HANDCRAFTED CONCRETE DÉCOR',
    description:
      'An elegant handmade concrete tealight holder featuring a beautiful golden textured finish.',
    image: '/products/golden-aura/Golden-Aura-Front-Without-Candle.jpeg',
    gallery: [
      '/products/golden-aura/Golden-Aura-Front-Without-Candle.jpeg',
      '/products/golden-aura/Golden-Aura-Front-With-Candle.jpeg',
      '/products/golden-aura/Golden-Aura-Left-Side.jpeg',
      '/products/golden-aura/Golden-Aura-Right-Side.jpeg',
      '/products/golden-aura/Golden-Aura-Top-View.jpeg',
      '/products/golden-aura/Golden-Aura-Lifestyle.jpeg',
    ],
  },
  {
    name: 'Golden Gleam – Tealight Holder',
    price: 299,
    mrp: 399,
    discount: '25% off',
    stock: 4,
    category: 'HANDCRAFTED CONCRETE DÉCOR',
    description:
      'A beautiful handmade concrete tealight holder featuring a luxurious silver rim and textured golden finish.',
    image: '/products/golden-gleam/Golden-Gleam-Front-Without-Candle.jpeg',
    gallery: [
  '/products/golden-gleam/Golden-Gleam-Front-Without-Candle.jpeg',
  '/products/golden-gleam/Golden-Gleam-Right-Side.jpeg',
  '/products/golden-gleam/Golden-Gleam-Top-View.jpeg',
  '/products/golden-gleam/Golden-Gleam-Lifestyle.jpeg',
],
  },
  {
    name: 'Royal Gleam – Tealight Holder',
    price: 299,
    mrp: 399,
    discount: '25% off',
    stock: 5,
    category: 'HANDCRAFTED CONCRETE DÉCOR',
    description:
      'A unique handmade concrete tealight holder featuring a silver concrete body and a stunning textured golden top.',
    image: '/products/royal-gleam/Royal-Gleam-Front-Without-Candle.jpeg',
    gallery: [
  '/products/royal-gleam/Royal-Gleam-Front-Without-Candle.jpeg',
  '/products/royal-gleam/Royal-Gleam-Lifestyle.jpeg',
  '/products/royal-gleam/Royal-Gleam-Right-Side.jpeg',
  '/products/royal-gleam/Royal-Gleam-Top-View.jpeg',
],
  },
]



function App() {
const [selectedImages, setSelectedImages] = useState<string[] | null>(null)
const [selectedImageIndex, setSelectedImageIndex] = useState(0)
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
        
<section className="hero hero-banner" id="home">
  <img
    src="/sriglowcraft-hero-banner.webp"
    alt="SriGlowCraft handmade candle stands and elegant home decor"
    className="hero-banner-image"
  />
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
                  <img
  src={product.image}
  alt={product.name}
  onClick={() => {
    setSelectedImages(product.gallery)
    setSelectedImageIndex(0)
  }}
/>
                </div>
                <p className="product-category">
  {product.category}
</p>

<h3>{product.name}</h3>

<p className="product-description">
  {product.description}
</p>


<div className="product-price">
  <p>
    <strong>{'\u20B9'}{product.price}</strong>
    <span> M.R.P: </span>
    <del>{'\u20B9'}{product.mrp}</del>
    <span> ({product.discount})</span>
  </p>

  <p>You pay {'\u20B9'}{product.price}</p>

  <p className="product-stock">
  Only {product.stock} available in stock
</p>
</div>

<a
  href={`https://wa.me/919743488883?text=${encodeURIComponent(
    `Hello SriGlowCraft! I want to order ${product.name} for ₹249. Please share payment and delivery details. Thank you.`
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="order-now-button"
>
  ORDER NOW – WHATSAPP
</a>
<br />
<a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=sriglowcraft.tech@gmail.com&su=${encodeURIComponent('Product enquiry: ' + product.name)}&body=${encodeURIComponent("Hello SriGlowCraft,\n\nI'm interested in " + product.name + ". Please share more details.\n\nThank you.")}`}
  target="_blank"
  rel="noopener noreferrer"
>
  ENQUIRE ABOUT THIS PIECE →
</a>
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
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=sriglowcraft.tech@gmail.com&su=SriGlowCraft%20General%20Enquiry&body=Hello%20SriGlowCraft%2C%0A%0AI%20would%20like%20to%20know%20more%20about%20your%20handmade%20collection.%0A%0AThank%20you."
  target="_blank"
  rel="noopener noreferrer"
  className="primary-button"
>
  EMAIL US →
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

      {selectedImages && (
        <div className="gallery-modal" onClick={() => setSelectedImages(null)}>
          <div
            className="gallery-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gallery-close"
              onClick={() => setSelectedImages(null)}
            >
              ×
            </button>

            <button
              className="gallery-nav gallery-prev"
              onClick={() =>
                setSelectedImageIndex(
                  (selectedImageIndex - 1 + selectedImages.length) % selectedImages.length
                )
              }
            >
              ‹
            </button>

            <img
              src={selectedImages[selectedImageIndex]}
              alt="SriGlowCraft product preview"
            />

            <button
              className="gallery-nav gallery-next"
              onClick={() =>
                setSelectedImageIndex(
                  (selectedImageIndex + 1) % selectedImages.length
                )
              }
            >
              ›
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
