import { useState } from "react";
import NetlifyForm from "./NetlifyForm";
import karsonGoto from "../assets/images/karson-goto.jpeg";
import mineyMoeCover from "../assets/images/miney-moe-cover.jpeg";
import shirtBlack from "../assets/images/karson-shirt-black.png";
import shirtGray from "../assets/images/karson-shirt-gray.png";
import shirtBlue from "../assets/images/karson-shirt-blue.jpeg";
import shirtWhite from "../assets/images/karson-shirt-white.png";
import scratchBlack from "../assets/images/scratch-black.png";
import scratchWhite from "../assets/images/scratch-white.png";
function KarsonBlu({ onBack, onShop }) {
  const [activeSection, setActiveSection] = useState(null);
  const [selectedShirt, setSelectedShirt] = useState(shirtBlack);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedScratch, setSelectedScratch] = useState(scratchBlack);
  return (
  
    <div className="karson-page">

<button type="button" className="karson-back" onClick={onBack}>
  ← Back to Blu's Krew
</button>

      <section className="karson-hero">
        <h1>KARSON BLU</h1>

        <p>
          Built through pressure. Blooming anyway.
        </p>

        <div
          className="karson-award-badge"
          role="note"
          aria-label="2026 TrapRite Female Artist of the Year"
        >
          <span>2026 TRAPRITE AWARDS</span>
          <strong>FEMALE ARTIST OF THE YEAR</strong>
        </div>

        <a
  href="https://www.instagram.com/karson.blu/"
  target="_blank"
  rel="noopener noreferrer"
  className="artist-instagram"
>
  <svg
  className="instagram-icon"
  viewBox="0 0 24 24"
  aria-hidden="true"
>
  <path
    fill="currentColor"
    d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm.5 1.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"
  />
</svg>
<span>@karson.blu</span>
</a>
        <div className="karson-bio">
  <h2>ABOUT KARSON BLU</h2>

  <p>
    Karson Blu is the 2026 TrapRite Female Artist of the Year, a
    Minneapolis-born artist bringing gritty, edgy, unapologetic energy
    to every record and performance. Built through pressure and blooming
    anyway, Karson blends raw personality, confidence, and real-life
    experience into music designed to leave an impression.
  </p>

  <p>
    More than an artist, Karson Blu is part of a growing movement
    connecting music, media, live performances, and culture through
    Blu&apos;s Krew Media.
  </p>
</div>
      </section>

<img
  src={karsonGoto}
  alt="Karson Blu"
  className="karson-hero-photo"
/>

      <section className="karson-recognition" aria-labelledby="karson-recognition-title">
        <div className="karson-recognition-copy">
          <p>2026 TRAPRITE AWARDS</p>
          <h2 id="karson-recognition-title">FEMALE ARTIST OF THE YEAR</h2>
          <span>Karson Blu took home the honor. We are just getting started.</span>
        </div>
        <img
          src="/images/karson-traprite-female-artist-2026.webp"
          alt="Karson Blu — 2026 TrapRite Female Artist of the Year"
          className="karson-award-graphic"
          loading="lazy"
        />
      </section>

      <section className="karson-bio" aria-labelledby="karson-news-title">
        <h2 id="karson-news-title">THE LATEST CHAPTER</h2>
        <p>Music, live performances, and Artist of the Year recognition.</p>
        <a href="/news/karson-blu-builds-momentum-2026/" style={{color: '#8cdaff'}}>Read the Karson Blu feature →</a>
        <h3>Radio &amp; interviews</h3>
        <p>Karson Blu’s “Miney Moe” has received radio support from Live100 WURM and Rap Nerd Radio. Her interview with DJ Lazy K is available through Shaq Fu Radio.</p>
        <a href="https://www.shaqfuradio.com/dj-lazy-k-mixes-on-demand/" target="_blank" rel="noopener noreferrer" style={{color: '#8cdaff'}}>DJ Lazy K — mixes and interviews on demand ↗</a>
      </section>

      <section className="karson-options">

       <button
  className="karson-option"
  onClick={() => setActiveSection("music")}
>
  MUSIC
</button>

        <button
  className="karson-option"
  onClick={() => setActiveSection("videos")}
>
  VIDEOS
</button>

        <button
  className="karson-option"
 onClick={onShop}
>
          SHOP
        </button>

       <button
  className="karson-option"
  onClick={() => setActiveSection("booking")}
>
  BOOKING
</button>

      </section>
{activeSection === "music" && (
  <section className="karson-music">
    <h2>KARSON BLU MUSIC</h2>
    <div className="music-card">
  <img
    src={mineyMoeCover}
    alt="Miney Moe by Karson Blu"
    className="music-cover"
  />

  <h3>MINEY MOE</h3>
<p>Karson Blu</p>
<div className="music-players">

  <iframe
    title="Miney Moe on Spotify"
    src="https://open.spotify.com/embed/track/5zt43bGFTJpS1TByQHYOF5"
    width="100%"
    height="152"
    frameBorder="0"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    loading="lazy"
  ></iframe>

  <iframe
    title="Miney Moe on Apple Music"
    src="https://embed.music.apple.com/us/album/miney-moe/6794842293?i=6794842294"
    width="100%"
    height="175"
    frameBorder="0"
    allow="autoplay *; encrypted-media *;"
    loading="lazy"
  ></iframe>

</div>
</div>
</section>
)}
{activeSection === "videos" && (
  <section className="karson-videos">
    <h2>KARSON BLU VIDEOS</h2>
    <iframe
  width="100%"
  height="500"
  src="https://www.youtube.com/embed/8vCJNNzUpjg"
  title="Karson Blu - Miney Moe"
  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
></iframe>
  </section>
)}
{activeSection === "shop" && (
  <section className="karson-shop">
    <h2>KARSON BLU SHOP</h2>

    <div className="shop-product">
      <img
        src={selectedShirt}
        alt="Karson Blu Signature Tee"
        className="shop-product-image"
      />

      <h3>KARSON BLU SIGNATURE TEE</h3>
      <p>Available in Black, Gray, Blue & White</p>
      <div className="shirt-colors">
  <button
  className={selectedShirt === shirtBlack ? "selected" : ""}
  onClick={() => setSelectedShirt(shirtBlack)}
>
  BLACK
</button>

<button
  className={selectedShirt === shirtGray ? "selected" : ""}
  onClick={() => setSelectedShirt(shirtGray)}
>
  GRAY
</button>

<button
  className={selectedShirt === shirtBlue ? "selected" : ""}
  onClick={() => setSelectedShirt(shirtBlue)}
>
  BLUE
</button>

<button
  className={selectedShirt === shirtWhite ? "selected" : ""}
  onClick={() => setSelectedShirt(shirtWhite)}
>
  WHITE
</button>
</div>
<p className="shop-price">$30.00</p>

<p className="size-label">SELECT SIZE</p>

<div className="shirt-sizes">
  {["S", "M", "L", "XL", "2XL"].map((size) => (
    <button
      key={size}
      className={selectedSize === size ? "selected" : ""}
      onClick={() => setSelectedSize(size)}
    >
      {size}
    </button>
  ))}
</div>

<button className="shop-now-button" type="button">
  SHOP NOW
</button>
    </div>

    <div className="shop-product">
  <img
    src={selectedScratch}
    alt="Scratch the MF'N Karson Blu Tee"
    className="shop-product-image"
  />

  <h3>SCRATCH THE MF'N TEE</h3>
  <p>Available in Black & White</p>

  <div className="shirt-colors">
    <button
      className={selectedScratch === scratchBlack ? "selected" : ""}
      onClick={() => setSelectedScratch(scratchBlack)}
    >
      BLACK
    </button>

    <button
      className={selectedScratch === scratchWhite ? "selected" : ""}
      onClick={() => setSelectedScratch(scratchWhite)}
    >
      WHITE
    </button>
  </div>

  <p className="shop-price">$30.00</p>

  <p className="size-label">SELECT SIZE</p>

  <div className="shirt-sizes">
    {["S", "M", "L", "XL", "2XL"].map((size) => (
      <button
        key={size}
        className={selectedSize === size ? "selected" : ""}
        onClick={() => setSelectedSize(size)}
      >
        {size}
      </button>
    ))}
  </div>

  <button className="shop-now-button" type="button">
    SHOP NOW
  </button>
</div>
  </section>
)}
 {activeSection === "booking" && (
  <section className="karson-booking">
    <h2>BOOK KARSON BLU</h2>
  <NetlifyForm className="booking-form" name="karson-booking" submitClassName="booking-submit">
  <input
  type="text"
  name="name"
  placeholder="YOUR NAME"
  required
/>
  <input
  type="email"
  name="email"
  placeholder="EMAIL"
  required
/>
  <input
  type="tel"
  name="phone"
  placeholder="PHONE"
/>
  <input
  type="text"
  name="cityState"
  placeholder="CITY / STATE"
/>
  <input
  type="date"
  name="eventDate"
/>
<input
  type="text"
  name="venue"
  placeholder="VENUE"
/>
<input
  type="text"
  name="eventType"
  placeholder="EVENT TYPE"
/>
<input
  type="text"
  name="budget"
  placeholder="BUDGET"
/>
<textarea
  name="eventDetails"
  placeholder="TELL US ABOUT THE EVENT"
></textarea>

</NetlifyForm>
<p className="booking-fallback">Prefer email? <a href="mailto:booking@bluskrew.media">booking@bluskrew.media</a></p>
  </section>
)}
    </div>
  );
}

export default KarsonBlu;
