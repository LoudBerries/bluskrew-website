import { useState } from "react";

function Maintain({ onBack }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <main className="aj-page maintain-page">
      <button className="back-button" onClick={onBack}>
        ← Back to Blu’s Krew
      </button>

      <section className="aj-hero" aria-labelledby="maintain-name">
        <div className="aj-hero-image">
          {imageUnavailable ? (
            <div className="maintain-artwork-pending" aria-label="Maintain Entertainment">
              <strong>MAINTAIN</strong>
              <span>ENTERTAINMENT · THE ORCHESTRATOR</span>
            </div>
          ) : (
            <img
              src="/images/IMG_0554.jpeg"
              alt="Maintain Entertainment orchestration artwork, featuring an orchestra, music production gear and the Maintain logo"
              width="1263"
              height="1152"
              onError={() => setImageUnavailable(true)}
            />
          )}
        </div>
        <div className="aj-hero-copy">
          <p className="aj-eyebrow">CO-FOUNDER &amp; CEO | BLU’S KREW ENTERTAINMENT</p>
          <h1 id="maintain-name">MAINTAIN</h1>
          <h2>The Orchestrator</h2>
          <p>Founder of Maintain Entertainment</p>
        </div>
      </section>

      <section className="aj-about" aria-labelledby="maintain-story">
        <p className="aj-section-label">ABOUT MAINTAIN</p>
        <h2 id="maintain-story">The Art of Orchestration</h2>
        <p>Maintain is an entertainment executive, entrepreneur and, in his own words, an orchestrator. While many view entertainment through the lens of promotion and production, Maintain sees it through the art of orchestration.</p>
        <p>To Maintain, every event is a living composition. One side of the room has a responsibility, the other side has another. The front of the house operates independently of the back, while artists, DJs, security personnel, vendors and production teams each contribute their own unique elements. Many of these individuals may have never worked together before.</p>
        <p>Maintain’s gift is his ability to orchestrate those moving parts, creating a harmonious experience from a room full of strangers. He understands that every successful production requires someone who can recognize individual strengths, establish direction and bring everything together at precisely the right moment.</p>
        <p>Through Maintain Entertainment, Maintain has cultivated relationships throughout the Twin Cities entertainment community, connecting artists, promoters, venue owners and creative professionals while creating platforms for talent and opportunity.</p>
        <p>As Co-Founder and Chief Executive Officer of Blu’s Krew Entertainment, Maintain brings his philosophy of orchestration to the company’s leadership, event production, strategic partnerships and expansion into new markets. His ambition is to build an entertainment enterprise where collaboration becomes culture, opportunity becomes sustainable and collective success becomes the standard.</p>
        <p>For Maintain, orchestration is not simply a method of producing events. It is a philosophy of leadership, a way of conducting business and the foundation of how he brings his vision to life.</p>
        <p className="aj-about-close">Anyone can assemble a room full of talent. An orchestrator knows how to make that room perform as one.</p>
      </section>
    </main>
  );
}
export default Maintain;
