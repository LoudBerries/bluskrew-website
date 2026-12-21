function Brina({ onBack }) {
  return (
    <main className="aj-page brina-page">
      <button className="back-button" onClick={onBack}>
        Back to Blu’s Krew
      </button>

      <section className="aj-hero" aria-labelledby="brina-name">
        <div className="aj-hero-image brina-portrait">
          <img src="/images/brina.jpeg" alt="Brina, Chief Administrative Officer of Blu’s Krew" width="852" height="1553" />
        </div>
        <div className="aj-hero-copy">
          <p className="aj-eyebrow">CHIEF ADMINISTRATIVE OFFICER (CAO)</p>
          <h1 id="brina-name">BRINA</h1>
          <h2>Driven to see people win.</h2>
          <p className="brina-intro">
            As Junior Partner and Chief Administrative Officer, Brina handles scheduling, calls, event coordination, outreach, and vetting potential clients
            for Blu’s Krew—helping organize the work and relationships that
            move the company forward.
          </p>
          <a className="artist-instagram" href="https://www.instagram.com/brinaangelbaby/" target="_blank" rel="noopener noreferrer">
            <svg className="instagram-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm.5 1.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
            </svg>
            <span>@brinaangelbaby</span>
          </a>
        </div>
      </section>

      <section className="aj-about" aria-labelledby="brina-story">
        <p className="aj-section-label">ABOUT BRINA</p>
        <h2 id="brina-story">A fan of the music. A friend to the artists.</h2>
        <p>
          Brina is a music fan, a friend to artists, and someone driven by a desire
          to see people win. Her interest in the business grew through studio
          sessions, live shows, and time spent behind the scenes. Watching artists,
          promoters, and organizers work sparked her curiosity about what it takes
          to turn talent into a career.
        </p>
        <p>
          She joined AJ on the journey because she wanted to understand what he
          was building with Blu’s Krew—and help build it alongside him. Showing up
          became her way of discovering where she fit. The planning, organizing,
          and relationships drew her toward a larger purpose: learning the business
          and helping artists move forward.
        </p>
        <p>
          Brina brings ideas, research, and a commitment to following through. Her
          approach starts with getting to know an artist: understanding what they
          want, watching them perform, and noticing which songs people remember
          afterward. From there, she wants to help identify nearby markets, connect
          with local artists and promoters, and create opportunities to build an
          audience. One sign she would look for is someone returning to a second
          show and bringing a friend.
        </p>
        <p>
          Her ambition is to help turn that response into something bigger—mapping
          out campaigns that connect releases, performances, interviews, and content
          to gain fans, recognition, and traction. As those audiences grow, she wants
          to help build regional tours, track what shows cost and earn, and develop
          relationships that lead to repeat bookings and steady paid opportunities.
        </p>
        <p className="aj-about-close">
          Brina is still learning the game, and she’s willing to dig deep to
          understand it. Her commitment to the artists she works with is
          straightforward: when she says she’ll make a call, research an opportunity,
          or figure something out, she intends to come back with an answer.
        </p>
      </section>
    </main>
  );
}

export default Brina;
