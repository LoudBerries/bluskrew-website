import React from "react";
import Hero from "./components/Hero";
import Events from "./components/Events";
import VendorApplication from "./components/VendorApplication";
import KarsonBlu from "./components/KarsonBlu";
import KTMello from "./components/KTMello";
import Jay2X from "./components/Jay2X";
import J74L from "./components/J74L";
import AJ from "./components/aj";
import Brina from "./components/Brina";
import "./App.css";
import karsonLogo from './assets/images/karson-blu-logo.jpg.jpeg'
import karsonPhoto from "./assets/images/karson-photo.png";
import ktMelloLogo from './assets/images/Grunge style KT Mello logo.png'
import ktMelloPhoto from "./assets/images/kt-mello-photo.png";
import jay2xLogo from "./assets/images/jay2x-logo.jpeg.jpeg";
import jay2xPhoto from "./assets/images/jay2x-photo.png";
import j74lLogo from "./assets/images/j74l-scales-logo.jpeg.jpeg";
import j74lPhoto from "./assets/images/j74l-photo.png";
import Shop from "./components/Shop";
import urbanDripLogo from "./assets/images/urban-drip-logo.jpeg";
import loudberriesLogo from "./assets/images/loudberries-logo.jpeg";
import lonnie808Photo from "./assets/images/lonnie808-main.jpeg";
import frlQuonPhoto from "./assets/images/frl-quon-main.jpeg";
import BluChekReviews from "./components/BluChekReviews";
import BluChekPublisher from "./components/BluChekPublisher";
const sponsors = [
  {
    name: "Urban Drip",
    link: "https://www.instagram.com/urbandripbp/",
    logo: urbanDripLogo,
  },
  {
    name: "LoudBerries",
    link: "https://www.instagram.com/loudberries_clothing/",
    logo: loudberriesLogo,
  },
];
const pathToPage = (pathname) => {
  const path = pathname.replace(/\/+$/, "") || "/";

  const routes = {
    "/": "home",
    "/karsonblu": "karson",
    "/karson-blu": "karson",
    "/ktmello": "ktmello",
    "/kt-mello": "ktmello",
    "/jay2x": "jay2x",
    "/j74l": "j74l",
    "/aj": "aj",
    "/brina": "brina",
    "/community": "community",
    "/aj-harris": "aj",
    "/shop": "shop",
    "/contact": "contact",
    "/events": "events",
    "/vendors": "vendors",
    "/vendor-application-received": "vendor-application-received",
    "/blu-chek-reviews": "blu-chek-reviews",
    "/blu-chek-publisher": "blu-chek-publisher",
  };

  return routes[path.toLowerCase()] || "home";
};

const pageToPath = {
  home: "/",
  karson: "/karsonblu",
  ktmello: "/ktmello",
  jay2x: "/jay2x",
  j74l: "/j74l",
  aj: "/aj",
  brina: "/brina",
  community: "/community",
  shop: "/shop",
  contact: "/contact",
  events: "/events",
  vendors: "/vendors",
  "vendor-application-received": "/vendor-application-received",
  "blu-chek-reviews": "/blu-chek-reviews",
  "blu-chek-publisher": "/blu-chek-publisher",
};

export default function App() {
  const [page, setPage] = React.useState(() =>
    pathToPage(window.location.pathname)
  );
  const [shopReturnPage, setShopReturnPage] = React.useState("home");
  const [showMusicVideos, setShowMusicVideos] = React.useState(false);

  React.useEffect(() => {
    const handlePopState = () => {
      setPage(pathToPage(window.location.pathname));
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = React.useCallback((nextPage, options = {}) => {
    const nextPath = pageToPath[nextPage] || "/";
    const method = options.replace ? "replaceState" : "pushState";

    if (window.location.pathname !== nextPath) {
      window.history[method]({}, "", nextPath);
    }

    setPage(nextPage);
    window.scrollTo(0, 0);
  }, []);

if (page === "community") return <main style={{background:"#07111f",color:"white",minHeight:"100vh",padding:"24px",boxSizing:"border-box"}}><section style={{maxWidth:"760px",margin:"0 auto",overflowWrap:"break-word"}}><a href="/" style={{color:"#9edcff"}}>← Home</a><h1>COMMUNITY</h1><p>Beyond the music. Blu’s Krew and Live Life Elevated believe in showing up, giving back and building stronger communities together.</p><h2>Gratitude in Action</h2><p>Our Feed My Starving Children volunteer story is coming soon.</p></section></main>;
if (page === "shop") return <Shop onBack={() => navigate(shopReturnPage)} />;
  if (page === "karson") {
return <KarsonBlu onBack={() => navigate("home")} onShop={() => { setShopReturnPage("karson"); navigate("shop"); }} />;
}
 if (page === "ktmello") {
return <KTMello onBack={() => navigate("home")} onShop={() => { setShopReturnPage("ktmello"); navigate("shop"); }} />;
}
if (page === "jay2x") {
  return <Jay2X onBack={() => navigate("home")} onShop={() => { setShopReturnPage("jay2x"); navigate("shop"); }} />;
}
if (page === "j74l") {
  return <J74L onBack={() => navigate("home")} onShop={() => { setShopReturnPage("j74l"); navigate("shop"); }} />;
}
if (page === "brina") {
  return <Brina onBack={() => navigate("home")} />;
}
if (page === "aj") {
  return <AJ onBack={() => navigate("home")} />;
}
if (page === "blu-chek-reviews") {
  return <BluChekReviews onBack={() => navigate("home")} />;
  }
  if (page === "blu-chek-publisher") {
  return <BluChekPublisher onBack={() => navigate("home")} />;
}
if (page === "events") return <Events onBack={() => navigate("home")} />;
if (page === "vendors") return <VendorApplication />;
if (page === "vendor-application-received") return <VendorApplication received />;
if (page === "contact") {
  return (
    <main
      style={{
        backgroundColor: "#07111f",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <button
        onClick={() => navigate("home")}
        style={{
          margin: "24px",
          background: "transparent",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        ← Back
      </button>

      <section className="contact-section">
        <h2>CONTACT</h2>
        <p className="contact-intro">Let's build something.</p>

        <form
          name="general-contact"
          method="POST"
          data-netlify="true"
          className="contact-form"
        >
          <input type="hidden" name="form-name" value="general-contact" />

          <input type="text" name="name" placeholder="Name" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="tel" name="phone" placeholder="Phone" />

          <select name="inquiry" defaultValue="" required>
            <option value="" disabled>I'm contacting about...</option>
            <option value="business">Business / Sponsorship</option>
            <option value="artist">Artist Opportunity</option>
            <option value="production">Production / Content</option>
            <option value="events">Events</option>
            <option value="other">Other</option>
          </select>

          <textarea
            name="message"
            placeholder="Tell us what you're working on..."
            rows="5"
            required
          />

          <button type="submit">SEND</button>
        </form>
      </section>
      <section id="standard-guest-list" className="contact-section">
  <h2>THE STANDARD</h2>
  <p className="contact-intro">
    Join the guest list. Leave the streetwear in the streets.
  </p>

  <form
    name="standard-guest-list"
    method="POST"
    data-netlify="true"
    className="contact-form"
  >
    <input
      type="hidden"
      name="form-name"
      value="standard-guest-list"
    />

    <input
      type="text"
      name="name"
      placeholder="First & Last Name"
      required
    />

    <input
      type="tel"
      name="phone"
      placeholder="Phone"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Email"
      required
    />

    <input
      type="text"
      name="instagram"
      placeholder="Instagram @"
    />

    <input
      type="date"
      name="birthday"
      required
    />

    <input
      type="text"
      name="host"
      placeholder="Who invited you? / Host"
    />

    <label>
      <input
        type="checkbox"
        name="future-events"
        value="yes"
      />
      Keep me updated about future The Standard events.
    </label>

    <button type="submit">JOIN THE GUEST LIST</button>
  </form>
</section>
    </main>
  );
}
return (
    <main
      style={{
        backgroundColor: "#07111f",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "0 20px",
boxSizing: "border-box",
        }}
      >
        <nav className="site-nav">
          <a className="site-nav-brand" href="/">Blu's Krew</a>

          <div className="site-nav-links">
          <a href="/">Home</a>
<a href="/#artists">Artists</a>
<a href="/#media">Media</a>
<a href="/news">News</a>
<a href="/community">Community</a>
<a href="/#artist-development">Artist Development</a>
<a className="site-nav-feature" href="/blu-chek-reviews">Reviews</a>
<a href="/shop">Shop</a>
<a href="/events">Events</a>
<a href="/contact">Contact</a>
          </div>
        </nav>
     <Hero />
     <div className="bk-home-actions" aria-label="Blu’s Krew quick actions">
       <a href="/events">EVENT TICKETS</a>
       <a href="/blu-chek-reviews">SUBMIT MUSIC FOR REVIEW</a>
       <a href="/contact">BOOKINGS & PARTNERSHIPS</a>
     </div>

     <section className="blu-chek-home-feature">
       <div className="blu-chek-home-copy">
         <p className="blu-chek-home-eyebrow">BLU CHEK</p>
         <h2>RECORD REVIEWS</h2>
         <p>
           Valid or Not Valid? Independent music reviewed track by track,
           with direct feedback from a management, marketing and audience perspective.
         </p>
       </div>
       <a href="/blu-chek-reviews" className="blu-chek-home-button">READ THE REVIEWS</a>
     </section>

     <section className="blu-chek-home-feature" aria-labelledby="karson-news-title">
       <div className="blu-chek-home-copy">
         <p className="blu-chek-home-eyebrow">ARTIST NEWS</p>
         <h2 id="karson-news-title">KARSON BLU BUILDS MOMENTUM</h2>
         <p>Music, live performances, and 2026 Female Artist of the Year recognition. Read Karson’s latest chapter.</p>
       </div>
       <a href="/news/karson-blu-builds-momentum-2026" className="blu-chek-home-button">READ THE STORY</a>
     </section>

     <section className="sponsors-section">
  <p className="sponsors-label">SPONSORED BY</p>

  <div className="sponsors-grid">
    {sponsors.map((sponsor) => (
      <a
        key={sponsor.name}
        href={sponsor.link}
        target="_blank"
        rel="noopener noreferrer"
        className="sponsor-card"
      >
        <img
          src={sponsor.logo}
          alt={`${sponsor.name} logo`}
          className={`sponsor-logo ${
            sponsor.name === "Urban Drip" ? "urban-drip-logo" : ""
          }`}
        />
        <span>{sponsor.name}</span>
      </a>
    ))}
  </div>
</section>
     <section id="artists">
     <h1>Meet Blu’s Krew Artists</h1>
     <div className="artist-grid">
<a
  className="artist-card karson-card"
  href="/karsonblu/"
  onClick={() => {
  window.gtag?.("event", "page_view", {
    page_title: "Karson Blu",
    page_path: "/karsonblu",
  });
}}
>
  <img
    src={karsonLogo}
    loading="lazy"
    alt="Karson Blu"
    className="artist-logo karson-logo"
  />

  <img
    src={karsonPhoto}
    loading="lazy"
    alt="Karson Blu"
    className="artist-photo karson-photo"
  />
</a>
<a
  className="artist-card kt-card"
  href="/ktmello/"
  onClick={() => {
    window.gtag?.("event", "page_view", {
      page_title: "KT Mello",
      page_path: "/ktmello",
    });
  }}
>
  <img
  src={ktMelloLogo}
    loading="lazy"
  alt="KT Mello"
  className="artist-logo kt-logo"
/>
  <img
  src={ktMelloPhoto}
    loading="lazy"
  alt="KT Mello"
  className="artist-photo kt-photo"
/>
</a>
<a
  className="artist-card jay-card"
  href="/jay2x/"
  onClick={() => {
    window.gtag?.("event", "page_view", {
      page_title: "Jay2X",
      page_path: "/jay2x",
    });
  }}
>
 <img
  src={jay2xLogo}
    loading="lazy"
  alt="Jay2X"
  className="artist-logo jay-logo"
/>
  <img
  src={jay2xPhoto}
    loading="lazy"
  alt="Jay2X"
  className="artist-photo jay-photo"
/>
</a>

<a
  className="artist-card j74l-card"
  href="/j74l/"
  onClick={() => {
    window.gtag?.("event", "page_view", {
      page_title: "J74L",
      page_path: "/j74l",
    });
  }}
>
  <img
    src={j74lLogo}
    loading="lazy"
    alt="J74L"
    className="artist-logo j74l-logo"
  />

  <img
    src={j74lPhoto}
    loading="lazy"
    alt="J74L"
    className="artist-photo j74l-photo"
  />
</a>
</div>

     </section>
     <section className="krew-section">
  <h2>MEET THE LEADERSHIP</h2>

  <div className="krew-grid">
   <a
  className="krew-card"
  href="/aj/"
  onClick={() => {
    window.gtag?.("event", "page_view", {
      page_title: "AJ Harris",
      page_path: "/aj",
    });
  }}
>
      <h3>AJ HARRIS</h3>
      <p>Founder • Manager • Creative Director</p>
      <span>The guy behind Blu's Krew.</span>
    </a>
    <a
      className="krew-card"
      href="/brina"
      onClick={() => {
        window.gtag?.("event", "page_view", {
          page_title: "Brina | Chief Administration Officer",
          page_path: "/brina",
        });
      }}
    >
      <h3>BRINA</h3>
      <p>Chief Administration Officer (CAO)</p>
      <span>Scheduling • Outreach • Client Vetting</span>
    </a>
  </div>
</section>
 <section id="artist-development" className="developing-section">
  <h2>ARTIST DEVELOPMENT</h2>
  <p className="contact-intro">Signed artists building the next chapter with Blu's Krew.</p>

  <div className="developing-grid">
    
  </div>

  <h3>DEVELOPING TALENT</h3>
  <div className="developing-grid">
    <a
      href="https://www.instagram.com/gotdamnlonnie/"
      target="_blank"
      rel="noopener noreferrer"
      className="developing-card"
    >
      <img src={lonnie808Photo} alt="Lonnie808" />
      <h3>LONNIE808</h3>
      <p>@gotdamnlonnie</p>
    </a>
    <a
  href="https://www.instagram.com/frl.quon/"
  target="_blank"
  rel="noopener noreferrer"
  className="developing-card"
>
  <img src={frlQuonPhoto} alt="FRL Quon" />
  <h3>FRL QUON</h3>
  <p>@frl.quon</p>
</a>
  </div>
</section>    
     
     <section id="media">
  <h2>Media</h2>
<div className="media-grid">
  <a
  href="https://www.youtube.com/@bluskrewtv"
  target="_blank"
  rel="noopener noreferrer"
  className="media-card media-link"
>
  <h3>Blu's Krew TV</h3>
  <p>Original shows, interviews, behind-the-scenes and exclusive content.</p>
</a>

    <div
  className="media-card"
  onClick={() => setShowMusicVideos(!showMusicVideos)}
  style={{ cursor: "pointer" }}
>
      <h3>Music Videos</h3>
      <p>Watch the latest visuals from Blu's Krew artists.</p>
      {showMusicVideos && (
      <div className="vertical-video">
        <div className="vertical-video">
  <iframe
    src="https://www.youtube.com/embed/DSS3FlJ0AT4"
    title="Blu's Krew Music Video 2"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  ></iframe>
</div>
  <iframe
    src="https://www.youtube.com/embed/N1Z7tCPLWVc"
    title="Blu's Krew Music Video"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  ></iframe>
</div>
)}
    </div>

    <div
  className="media-card"
  onClick={() => {
    window.gtag?.("event", "page_view", {
      page_title: "Blu Chek Record Reviews",
      page_path: "/blu-chek-reviews",
    });
    navigate("blu-chek-reviews");
  }}
  style={{ cursor: "pointer" }}
>
  <h3>Blu Chek Record Reviews</h3>
  <p>$50 professional record assessment. Valid or Not Valid?</p>
</div>
  </div>
</section>


     
      </div>
    </main>
  );
}
