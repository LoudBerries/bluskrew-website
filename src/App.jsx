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
import Maintain from "./components/Maintain";
import NetlifyForm from "./components/NetlifyForm";
import PublisherAbout from "./components/PublisherAbout";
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
    "/maintain": "maintain",
    "/community": "community",
    "/about": "about",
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
  karson: "/karsonblu/",
  ktmello: "/ktmello/",
  jay2x: "/jay2x/",
  j74l: "/j74l/",
  aj: "/aj/",
  brina: "/brina/",
  maintain: "/maintain/",
  community: "/community/",
  about: "/about/",
  shop: "/shop/",
  contact: "/contact/",
  events: "/events/",
  vendors: "/vendors/",
  "vendor-application-received": "/vendor-application-received/",
  "blu-chek-reviews": "/blu-chek-reviews/",
  "blu-chek-publisher": "/blu-chek-publisher/",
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

if (page === "community") return (
  <main style={{ background: "#07111f", color: "#f5f7fb", minHeight: "100vh", boxSizing: "border-box", padding: "clamp(16px, 5vw, 36px)", fontFamily: "Arial, sans-serif", overflowX: "hidden" }}>
    <article style={{ width: "100%", maxWidth: "800px", margin: "0 auto", boxSizing: "border-box", overflowWrap: "anywhere" }}>
      <nav style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px", marginBottom: "32px", fontSize: "14px" }}>
        <a href="/" style={{ color: "#b9e7ff", textDecoration: "none" }}>← Blu’s Krew Home</a>
        <a href="/community/" style={{ color: "#b9e7ff", textDecoration: "none", fontWeight: 700 }}>Community</a>
      </nav>
      <p style={{ color: "#9dd8f5", fontWeight: 800, letterSpacing: "0.15em", fontSize: "12px", textTransform: "uppercase", margin: "0 0 12px" }}>BLU’S KREW × LIVE LIFE ELEVATED • COMMUNITY</p>
      <h1 style={{ fontSize: "clamp(34px, 7vw, 58px)", lineHeight: 1.08, letterSpacing: "-0.035em", margin: "0 0 15px" }}>Gratitude in Action</h1>
      <p style={{ color: "#d2dfeb", fontSize: "clamp(17px, 3vw, 21px)", lineHeight: 1.5, margin: "0 0 16px" }}>Giving Back with Feed My Starving Children</p>
      <p style={{ color: "#aabccc", fontSize: "13px", margin: "0 0 28px" }}>November 28, 2026 • Coon Rapids, Minnesota • Live Life Elevated & Blu’s Krew</p>
      <figure style={{ margin: "0 0 30px" }}>
        <img src={encodeURI("/ChatGPT Image Nov 28, 2026, 10_56_15 PM.jpg")} alt="Volunteers working together at the meal packing event, with family members smiling in the background" style={{ width: "100%", maxWidth: "100%", height: "auto", display: "block", borderRadius: "12px" }} />
        <figcaption style={{ color: "#bfd0df", fontSize: "13px", lineHeight: 1.6, paddingTop: "10px" }}>Different generations, different backgrounds, one common mission: feeding children around the world.</figcaption>
      </figure>
      <div style={{ maxWidth: "720px", margin: "0 auto", fontFamily: "Georgia, serif", fontSize: "clamp(17px, 2.7vw, 20px)", lineHeight: 1.85 }}>
        <p>When the bell rang, a room full of strangers erupted in cheers. We hadn’t won a trophy or a cash prize. We had filled another pallet with food destined for children facing hunger somewhere in the world.</p>
        <p>On Saturday, November 28, 2026, members of Live Life Elevated and Blu’s Krew joined other volunteers at Feed My Starving Children in Coon Rapids, Minnesota, to turn gratitude into action.</p>
        <p>For ninety minutes, with Christmas music playing, laughter filling the room and everyone working toward a common goal, we were reminded of how much good ordinary people can accomplish when they come together.</p>
        <h2 style={{ fontFamily: "Arial, sans-serif", fontSize: "clamp(23px, 4.8vw, 32px)", lineHeight: 1.2, marginTop: "40px" }}>Strangers Becoming Teammates</h2>
        <p>After checking in, washing our hands and putting on protective gear, we watched a short presentation about the impact volunteers can have on children around the world. Then it was time to get to work.</p>
        <p>Scooping rice, soy and a vitamin blend into bags, weighing them, heat-sealing them and boxing the finished meals quickly became a rhythm.</p>
        <figure style={{ margin: "28px 0" }}>
          <img src={encodeURI("/ChatGPT Image Nov 28, 2026, 10_55_20 PM.jpg")} alt="A volunteer laughing near a person scooping ingredients with blue gloves" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }} />
          <figcaption style={{ color: "#bfd0df", fontFamily: "Arial, sans-serif", fontSize: "13px", lineHeight: 1.6, paddingTop: "10px" }}>Laughter, teamwork and a shared purpose made giving back an unforgettable experience.</figcaption>
        </figure>
        <p>Each packing station was named after a country. Ours, Station Five, represented Haiti. Every time we completed a box, we shouted “Haiti!” A volunteer would collect it, and we would cheer before getting right back to work.</p>
        <p>Meanwhile, Station Zaire was giving us some serious competition. It seemed like every time we finished one box, they had finished two. We certainly weren’t slacking, but whatever system they had going over there was working!</p>
        <p>Our station completed twelve boxes, and although the competition was friendly, there were no losers in that room. Every box represented another opportunity to feed children in need.</p>
        <figure style={{ margin: "28px 0" }}>
          <img src={encodeURI("/ChatGPT Image Nov 28, 2026, 10_55_44 PM.jpg")} alt="Live Life Elevated volunteer in black LoudBerries shirt working alongside fellow volunteers" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }} />
          <figcaption style={{ color: "#bfd0df", fontFamily: "Arial, sans-serif", fontSize: "13px", lineHeight: 1.6, paddingTop: "10px" }}>Every bag sealed brings another nutritious meal one step closer to a child in need.</figcaption>
        </figure>
        <h2 style={{ fontFamily: "Arial, sans-serif", fontSize: "clamp(23px, 4.8vw, 32px)", lineHeight: 1.2, marginTop: "40px" }}>Giving Back Across Generations</h2>
        <p>One of the most rewarding parts of the experience was sharing it with our family, especially the younger generation. Giving children an opportunity to participate in something bigger than themselves teaches lessons about teamwork, compassion and taking action.</p>
        <figure style={{ margin: "28px 0" }}>
          <img src={encodeURI("/ChatGPT Image Nov 28, 2026, 10_55_33 PM.jpg")} alt="Family members and volunteers at a packing station with boxes behind them" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }} />
          <figcaption style={{ color: "#bfd0df", fontFamily: "Arial, sans-serif", fontSize: "13px", lineHeight: 1.6, paddingTop: "10px" }}>Teaching the next generation that making a difference begins with taking action.</figcaption>
        </figure>
        <p>We also met people from different walks of life throughout the Twin Cities. We exchanged stories, shared jokes and enjoyed each other’s company while working toward a common goal. Between the Christmas music, conversations and cheering, volunteering felt less like an obligation and more like a celebration with a purpose.</p>
        <h2 style={{ fontFamily: "Arial, sans-serif", fontSize: "clamp(23px, 4.8vw, 32px)", lineHeight: 1.2, marginTop: "40px" }}>Ninety Minutes. A Year of Impact.</h2>
        <p>By the end of our volunteer session, everyone in the room had collectively packed <strong>74 boxes containing 15,984 meals</strong>, enough to provide 44 children with a daily meal for an entire year.</p>
        <p>We didn’t know exactly where the meals we packaged would be sent, and we didn’t need to. Knowing that our time and effort could make a difference in the lives of children somewhere in the world was enough.</p>
        <figure style={{ margin: "28px 0" }}>
          <img src={encodeURI("/ChatGPT Image Nov 28, 2026, 10_54_49 PM.jpg")} alt="Family group posing in front of the results board showing 74 boxes and 15,984 meals" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }} />
          <figcaption style={{ color: "#bfd0df", fontFamily: "Arial, sans-serif", fontSize: "13px", lineHeight: 1.6, paddingTop: "10px" }}>Together, we helped pack 15,984 meals, enough to provide 44 children with a daily meal for an entire year.</figcaption>
        </figure>
        <h2 style={{ fontFamily: "Arial, sans-serif", fontSize: "clamp(23px, 4.8vw, 32px)", lineHeight: 1.2, marginTop: "40px" }}>More Than a Season of Gratitude</h2>
        <p>During a time of year when many of us reflect on what we are thankful for, this experience gave us an opportunity to express that gratitude through action. It was a blessing to give back, and a reminder that making a meaningful difference doesn’t always require a large financial contribution. Sometimes it simply requires showing up.</p>
        <p>On behalf of Live Life Elevated and Blu’s Krew, we extend our appreciation to Feed My Starving Children, its staff and the volunteers who made this experience so enjoyable. We will be back, and we hope to bring more members of our extended Blu’s Krew family with us.</p>
        <p>Feed My Starving Children offers volunteer opportunities in Coon Rapids, Eagan and Chanhassen, Minnesota. Find a location that works for you, bring your family and friends, and experience the joy of giving back.</p>
        <p>Hopefully, next time, you’ll be standing in that room cheering alongside us.</p>
      </div>
      <div style={{ marginTop: "35px", padding: "24px", border: "1px solid #335777", borderRadius: "14px", background: "#10253a" }}>
        <p style={{ fontSize: "14px", marginTop: 0, color: "#c9dbeb" }}>Want to join a future volunteer session?</p>
        <a href="https://www.fmsc.org/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", maxWidth: "100%", padding: "13px 19px", borderRadius: "8px", background: "#d5f1ff", color: "#081c30", fontWeight: 800, fontSize: "15px", textAlign: "center", boxSizing: "border-box", textDecoration: "none" }}>Explore Feed My Starving Children volunteering ↗</a>
      </div>
      <p style={{ color: "#b0c1d0", fontSize: "13px", marginTop: "30px" }}>A community story from Live Life Elevated and Blu’s Krew.</p>
    </article>
  </main>
);
if (page === "about") return <PublisherAbout />;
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
if (page === "maintain") { return <Maintain onBack={() => navigate("home")} />; }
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
        <p>For bookings and partnerships, email <a href="mailto:booking@bluskrew.media">booking@bluskrew.media</a>.</p>
        <p>Artist consultations: <a href="mailto:consulting@bluskrew.media?subject=Free%2030-minute%20artist%20consultation">Request a free 30-minute introductory consultation</a>. A personalized 60-minute strategy consultation costs $50; there is no obligation to purchase.</p>

        <NetlifyForm name="general-contact" className="contact-form" submitLabel="SEND" successMessage="Your message was sent. Our team will be in touch.">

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

        </NetlifyForm>
      </section>
      <section id="standard-guest-list" className="contact-section">
  <h2>THE STANDARD</h2>
  <p className="contact-intro">
    Join the guest list. Leave the streetwear in the streets.
  </p>

  <NetlifyForm name="standard-guest-list" className="contact-form" submitLabel="JOIN THE GUEST LIST" successMessage="Your guest list request was sent.">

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

  </NetlifyForm>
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
<a href="/news/">News</a>
<a href="/about/">About</a>
<a href="/community/">Community</a>
<a href="/#artist-development">Artist Development</a>
<a className="site-nav-feature" href="/blu-chek-reviews/">Reviews</a>
<a href="/shop/">Shop</a>
<a href="/events/">Events</a>
<a href="/contact/">Contact</a>
          </div>
        </nav>
     <Hero />
     <div className="bk-home-actions" aria-label="Blu’s Krew quick actions">
       <a href="/events/">LIVE EVENTS</a>
       <a href="/blu-chek-reviews/">SUBMIT MUSIC FOR REVIEW</a>
       <a href="/contact/">BOOKINGS & PARTNERSHIPS</a>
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
       <a href="/blu-chek-reviews/" className="blu-chek-home-button">READ THE REVIEWS</a>
     </section>

     <section className="blu-chek-home-feature" aria-labelledby="music-industry-connections-title">
       <div className="blu-chek-home-copy">
         <p className="blu-chek-home-eyebrow">ARTIST DEVELOPMENT</p>
         <h2 id="music-industry-connections-title">HOW TO BUILD MUSIC INDUSTRY CONNECTIONS AS AN INDEPENDENT ARTIST</h2>
         <p>A connection can open a door. Your work determines what happens next.</p>
       </div>
       <a href="/news/how-to-build-music-industry-connections/" className="blu-chek-home-button">READ THE ARTICLE</a>
     </section>

     <section className="blu-chek-home-feature" aria-labelledby="shardae-news-title">
       <div className="blu-chek-home-copy">
         <p className="blu-chek-home-eyebrow">CULTURE &amp; PERSONALITIES</p>
         <h2 id="shardae-news-title">SHARDAE ROBINSON: IN HER OWN WORDS</h2>
         <p>The Minnesota multimedia journalist talks community, radio and building DaeTV Network beyond the microphone.</p>
       </div>
       <a href="/news/shardae-robinson-in-her-own-words/" className="blu-chek-home-button">READ THE STORY</a>
     </section>

     <section className="blu-chek-home-feature" aria-labelledby="independent-artist-news-title">
       <div className="blu-chek-home-copy">
         <p className="blu-chek-home-eyebrow">ARTIST DEVELOPMENT</p>
         <h2 id="independent-artist-news-title">HOW TO GROW AS AN INDEPENDENT ARTIST</h2>
         <p>Moving beyond your hometown starts with a strategy. Discover what may be holding your career back.</p>
       </div>
       <a href="/news/how-to-grow-as-an-independent-artist/" className="blu-chek-home-button">READ THE ARTICLE</a>
     </section>

     <section className="blu-chek-home-feature" aria-labelledby="big-vinaa-news-title">
        <div className="blu-chek-home-copy">
          <p className="blu-chek-home-eyebrow">ARTIST SPOTLIGHT</p>
          <h2 id="big-vinaa-news-title">BIG VINAA: BUILDING A MOVEMENT BEYOND MUSIC</h2>
          <p>Big Vinaa talks Loving The Crew, community outreach, Polo Scott and her next chapter in Minnesota hip-hop.</p>
        </div>
        <a href="/news/big-vinaa-loving-the-crew-minneapolis/" className="blu-chek-home-button">READ THE STORY</a>
      </section>

     <section className="blu-chek-home-feature" aria-labelledby="ak-news-title">
        <div className="blu-chek-home-copy">
          <p className="blu-chek-home-eyebrow">MAN OF THE YEAR 2026</p>
          <h2 id="ak-news-title">BIG HOMIE AK: A CHAMPION BEYOND THE COURT</h2>
          <p>Champion. Community. Mentor. Celebrating Arvesta “AK” Kelly Jr. and his legacy in Minnesota hip-hop.</p>
        </div>
        <a href="/news/big-homie-ak-man-of-the-year-2026/" className="blu-chek-home-button">READ THE TRIBUTE</a>
      </section>
      <section className="blu-chek-home-feature" aria-labelledby="karson-news-title">
       <div className="blu-chek-home-copy">
         <p className="blu-chek-home-eyebrow">ARTIST NEWS</p>
         <h2 id="karson-news-title">KARSON BLU BUILDS MOMENTUM</h2>
         <p>Music, live performances, and 2026 Female Artist of the Year recognition. Read Karson’s latest chapter.</p>
       </div>
       <a href="/news/karson-blu-builds-momentum-2026/" className="blu-chek-home-button">READ THE STORY</a>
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
      <p>Senior Founding Partner • CEO of Blu’s Krew Media</p>
      <span>Media leadership and strategy.</span>
    </a>
    <a className="krew-card" href="/maintain/"><h3>MAINTAIN | THE ORCHESTRATOR</h3><p>Co-Founder • CEO of Blu’s Krew Entertainment</p><span>Founder of Maintain Entertainment</span></a>
    <a
      className="krew-card"
      href="/brina/"
      onClick={() => {
        window.gtag?.("event", "page_view", {
          page_title: "Brina | Chief Administrative Officer",
          page_path: "/brina/",
        });
      }}
    >
      <h3>BRINA</h3>
      <p>Junior Partner • Chief Administrative Officer</p>
      <span>Scheduling • Outreach • Client Vetting</span>
    </a>
  </div>
</section>
 <section id="artist-development" className="developing-section">
  <h2>ARTIST DEVELOPMENT</h2>
  <p className="contact-intro">Developing talent building the next chapter with Blu's Krew.</p>
  <div className="developing-grid">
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
