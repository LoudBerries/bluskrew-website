import React from "react";

const styles = {
  main: { minHeight: "100vh", background: "#07111f", color: "#f4f7fb", fontFamily: "Arial, sans-serif", padding: "clamp(24px, 5vw, 56px) 20px", boxSizing: "border-box" },
  article: { maxWidth: "820px", margin: "0 auto", lineHeight: 1.7 },
  eyebrow: { color: "#96dfff", fontSize: "12px", fontWeight: 800, letterSpacing: ".16em", textTransform: "uppercase" },
  title: { fontSize: "clamp(34px, 6vw, 58px)", letterSpacing: "-.035em", lineHeight: 1.1 },
  heading: { fontSize: "clamp(22px, 3.5vw, 28px)", marginTop: "36px" },
  link: { color: "#9bdefd", textUnderlineOffset: "4px" },
  muted: { color: "#c4d2df" },
};

export default function PublisherAbout() {
  React.useEffect(() => {
    const oldTitle = document.title;
    document.title = "About Blu’s Krew Media | Publisher & Editorial Standards";
    return () => { document.title = oldTitle; };
  }, []);

  return (
    <main style={styles.main}>
      <article style={styles.article}>
        <nav aria-label="Page navigation"><a href="/" style={styles.link}>← Blu’s Krew Home</a></nav>
        <p style={{ ...styles.eyebrow, marginTop: "36px" }}>Independent Minnesota Media</p>
        <h1 style={styles.title}>About Blu’s Krew Media</h1>
        <p style={{ ...styles.muted, fontSize: "clamp(18px, 2.5vw, 21px)" }}>
          Blu’s Krew Media LLC is a Minnesota-based independent media and entertainment company covering music, culture, entrepreneurship and community.
        </p>
        <p>
          Through artist features, interviews, music reviews, event reporting and original media projects, Blu’s Krew connects emerging voices with broader audiences. Our reporting centers on independent music and the people helping build its creative community.
        </p>
        <h2 style={styles.heading}>Publisher and ownership</h2>
        <p>
          <strong>Publisher:</strong> Blu’s Krew Media LLC<br />
          <strong>Founding partnership:</strong> Live Life Elevated and Maintain Entertainment<br />
          <strong>Location:</strong> Minnesota, United States<br />
          <strong>Official website:</strong> <a href="https://bluskrew.media/" style={styles.link}>bluskrew.media</a>
        </p>
        <h2 style={styles.heading}>Ownership &amp; executive leadership</h2>
        <p>Blu’s Krew was established through the equal founding partnership of AJ Harris of Live Life Elevated and Maintain of Maintain Entertainment. The senior founding partners share responsibility for the strategic direction and growth of the Blu’s Krew enterprise.</p>
        <section aria-label="Executive leadership" style={{ display: "grid", gap: 12 }}>
          <div style={{ border: "1px solid #31475b", borderRadius: 12, padding: 18 }}><strong><a href="/aj/" style={styles.link}>AJ Harris</a></strong><br />Senior Founding Partner · CEO, Blu’s Krew Media</div>
          <div style={{ border: "1px solid #31475b", borderRadius: 12, padding: 18 }}><strong><a href="/duke/" style={styles.link}>Maintain | The Orchestrator</a></strong><br />Senior Founding Partner · CEO, Blu’s Krew Entertainment</div>
          <div style={{ border: "1px solid #31475b", borderRadius: 12, padding: 18 }}><strong><a href="/brina/" style={styles.link}>Brina</a></strong><br />Junior Partner · Chief Administrative Officer</div>
        </section>
        <h2 style={styles.heading}>Editorial standards</h2>
        <p>
          Our goal is to publish accurate, clearly presented coverage. We distinguish reported information from opinion and promotional material, and we seek to verify important claims before publication. When a claim is based on an artist, organizer or company representative, we aim to identify its source.
        </p>
        <p>
          Blu’s Krew also provides artist management, media services and event promotion. Some people and organizations covered on this website have business relationships with Blu’s Krew. Where relevant, articles should disclose those relationships so readers can evaluate our coverage with appropriate context. Paid content and sponsorships should be identified as such.
        </p>
        <h2 style={styles.heading}>Corrections</h2>
        <p>
          We welcome factual corrections. Please email <a href="mailto:aj@bluskrew.media?subject=Editorial%20correction" style={styles.link}>aj@bluskrew.media</a> with the article URL, the information you believe is incorrect and supporting evidence. We will review requests and, when warranted, update the article and note significant changes.
        </p>
        <h2 style={styles.heading}>Contact the publisher</h2>
        <p>
          For editorial inquiries, news tips or corrections, contact <a href="mailto:aj@bluskrew.media" style={styles.link}>aj@bluskrew.media</a>. For booking and business inquiries, visit our <a href="/contact/" style={styles.link}>contact page</a>.
        </p>
        <p style={{ ...styles.muted, fontSize: "14px", borderTop: "1px solid #31475b", paddingTop: "22px", marginTop: "36px" }}>Blu’s Krew Media LLC · Live Life Elevated &amp; Maintain Entertainment founding partnership</p>
      </article>
    </main>
  );
}
