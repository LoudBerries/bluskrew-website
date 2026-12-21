import "./VendorApplication.css";

// The December 12, 2026 event has ended. Keep shared legacy links useful
// without soliciting applications for a table that is no longer available.
export default function VendorApplication({ received = false }) {
  return (
    <main className="bk-vendors">
      <header className="bk-vendor-nav">
        <a href="/">BLU’S KREW</a>
        <a href="/events/">← EVENTS</a>
      </header>
      <section className="bk-vendor-received">
        <p className="bk-vendor-eyebrow">THE ROAST OF AK BLOCCBOSS · DECEMBER 12, 2026</p>
        <h1>VENDOR APPLICATIONS<br /><span>CLOSED.</span></h1>
        <p>The event has concluded and applications for it are no longer being accepted.</p>
        {received && <p>This former acknowledgment page is retained for visitors following an old link.</p>}
        <p>Interested in vending at a future Blu’s Krew event? Email <a href="mailto:booking@bluskrew.media?subject=Future%20Vendor%20Opportunities">booking@bluskrew.media</a> to inquire.</p>
        <a className="bk-vendor-button" href="/events/">VIEW EVENTS</a>
      </section>
      <footer className="bk-vendor-footer">BLU’S KREW · BUILT WITH INTENTION. <a href="/contact/">Questions? Get in touch ↗</a></footer>
    </main>
  );
}
