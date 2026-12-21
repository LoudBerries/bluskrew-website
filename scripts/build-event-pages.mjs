import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { join } from "node:path";

// Generate a real HTML entry point with the same Vite bundle and all existing forms.
// Facebook and other link scrapers read the metadata without executing JavaScript.
const dist = "dist";
const home = await readFile(join(dist, "index.html"), "utf8");
const meta = `
  <title>Live Events | Blu's Krew</title>
  <meta name="description" content="Explore upcoming Blu’s Krew events, artist performances and our past events archive." />
  <link rel="canonical" href="https://bluskrew.media/events/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Blu's Krew" />
  <meta property="og:title" content="Live Events | Blu's Krew" />
  <meta property="og:description" content="Upcoming performances, official event announcements and past events." />
  <meta property="og:url" content="https://bluskrew.media/events/" />
  <meta property="og:image" content="https://bluskrew.media/images/blus-krew-share.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Live Events | Blu's Krew" />
  <meta name="twitter:description" content="Upcoming performances, official event announcements and past events." />
  <meta name="twitter:image" content="https://bluskrew.media/images/blus-krew-share.jpg" />
`;
const eventHtml = home
  .replace(/<title>[^<]*<\/title>/, "")
  .replace(/<meta name="description"[^>]*\/>/g, "")
  .replace(/<meta property="og:[^>]*\/>/g, "")
  .replace(/<meta name="twitter:[^>]*\/>/g, "")
  .replace(/<link rel="canonical"[^>]*\/>/g, "")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
  .replace("</head>", `${meta}</head>`);
await mkdir(join(dist, "events"), { recursive: true });
await writeFile(join(dist, "events", "index.html"), eventHtml, "utf8");
console.log("Built /events social preview HTML.");

// Artist links need their own server-readable identity, including canonical URL.
// Reuse the existing public artist photo without changing the React page or forms.
await mkdir(join(dist, "images"), { recursive: true });
await copyFile("src/assets/images/karson-goto.jpeg", join(dist, "images", "karson-blu-epk.jpeg"));
const karsonMeta = `
  <title>Karson Blu | Official EPK & Booking | Blu's Krew</title>
  <meta name="description" content="Karson Blu, 2026 TrapRite Female Artist of the Year. Explore her music, radio appearances, videos and booking information." />
  <link rel="canonical" href="https://bluskrew.media/karsonblu/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Blu's Krew" />
  <meta property="og:title" content="Karson Blu | Official EPK & Booking" />
  <meta property="og:description" content="2026 TrapRite Female Artist of the Year. Music, videos, artist bio and booking information for Minneapolis artist Karson Blu." />
  <meta property="og:url" content="https://bluskrew.media/karsonblu/" />
  <meta property="og:image" content="https://bluskrew.media/images/karson-blu-epk.jpeg" />
  <meta property="og:image:secure_url" content="https://bluskrew.media/images/karson-blu-epk.jpeg" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:alt" content="Karson Blu — official artist portrait" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Karson Blu | Official EPK & Booking" />
  <meta name="twitter:description" content="2026 TrapRite Female Artist of the Year. Explore Karson Blu's music, videos and booking information." />
  <meta name="twitter:image" content="https://bluskrew.media/images/karson-blu-epk.jpeg" />
  <meta name="twitter:image:alt" content="Karson Blu — official artist portrait" />
`;
const karsonHtml = home
  .replace(/<title>[^<]*<\/title>/, "")
  .replace(/<meta name="description"[^>]*\/>/g, "")
  .replace(/<meta property="og:[^>]*\/>/g, "")
  .replace(/<meta name="twitter:[^>]*\/>/g, "")
  .replace(/<link rel="canonical"[^>]*\/>/g, "")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
  .replace("</head>", `${karsonMeta}</head>`);
for (const path of ["karsonblu", "karson-blu"]) {
  await mkdir(join(dist, path), { recursive: true });
  await writeFile(join(dist, path, "index.html"), karsonHtml, "utf8");
}
console.log("Built Karson Blu EPK social preview HTML.");

// Keep the vendor invitation distinct when shared and provide a real POST landing page.
for (const [path, title, description] of [
  ["vendors", "Vendor Applications Closed | Blu’s Krew", "The December 12, 2026 Roast of AK BLOCCBOSS has concluded. Vendor applications are closed."],
  ["vendor-application-received", "Vendor Applications Closed | Blu’s Krew", "The December 12, 2026 event has concluded. This former acknowledgment page is archived."],
]) {
  const vendorMeta = `
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="https://bluskrew.media/${path}/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Blu’s Krew" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="https://bluskrew.media/${path}/" />
  <meta property="og:image" content="https://bluskrew.media/images/roast-of-ak-flyer.jpg" />
  <meta property="og:image:alt" content="The Roast of Big Homie AK at The Cabooze" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="https://bluskrew.media/images/roast-of-ak-flyer.jpg" />
  <meta name="robots" content="noindex" />`;
  const html = home
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description"[^>]*\/>/g, "")
    .replace(/<meta property="og:[^>]*\/>/g, "")
    .replace(/<meta name="twitter:[^>]*\/>/g, "")
    .replace(/<link rel="canonical"[^>]*\/>/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
    .replace("</head>", `${vendorMeta}</head>`);
  await mkdir(join(dist, path), { recursive: true });
  await writeFile(join(dist, path, "index.html"), html, "utf8");
}
console.log("Built vendor application and acknowledgment HTML.");

/* Give each public React route a distinct, server-readable search identity. */
const seoPages = [
  ["ktmello", "KT Mello | Artist Profile & Booking | Blu's Krew", "Explore KT Mello's artist profile, music and booking information with Blu's Krew Media."],
  ["jay2x", "Jay2X | Artist Profile & Booking | Blu's Krew", "Discover Jay2X, a member of RDM, his music, artist profile and booking information with Blu's Krew Media."],
  ["j74l", "J74L | Artist Profile & Booking | Blu's Krew", "Explore J74L's artist profile, music and booking information with Blu's Krew Media."],
  ["aj", "AJ Harris | CEO of Blu's Krew Media", "Meet AJ Harris, Co-Founder of Blu’s Krew and CEO of Blu’s Krew Media."],
  ["brina", "Brina | Chief Administrative Officer | Blu's Krew", "Meet Brina, Chief Administrative Officer of Blu's Krew. Scheduling, outreach, client vetting, and a drive to help artists win."],
  ["maintain", "Maintain | The Orchestrator | Blu's Krew", "Meet Maintain, Co-Founder and CEO of Blu’s Krew Entertainment."],
  ["blu-chek-publisher", "Blu Chek Publisher | Blu's Krew", "Private review publishing control."],
  ["shop", "Shop | Blu's Krew", "Explore merchandise from Blu's Krew and its artists."],
  ["contact", "Contact | Blu's Krew Media", "Contact Blu's Krew Media about bookings, partnerships, events and artist opportunities."],
  ["blu-chek-reviews", "Blu Chek Record Reviews | Blu's Krew", "Explore Blu Chek record reviews and submit independent music for review."]
];
for (const [path, title, description] of seoPages) {
  const safe = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const url = "https://bluskrew.media/" + path + "/";
  const shareImage = path === "brina" ? "brina.jpeg" : "blus-krew-share.jpg";
  const meta = `
    <title>${safe(title)}</title>
    <meta name="description" content="${safe(description)}" />
    <link rel="canonical" href="${url}" />
    ${path === "blu-chek-publisher" ? '<meta name="robots" content="noindex" />' : ""}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Blu's Krew" />
    <meta property="og:title" content="${safe(title)}" />
    <meta property="og:description" content="${safe(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="https://bluskrew.media/images/${shareImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safe(title)}" />
    <meta name="twitter:description" content="${safe(description)}" />
    <meta name="twitter:image" content="https://bluskrew.media/images/${shareImage}" />
  `;
  const html = home
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description"[^>]*\/>/g, "")
    .replace(/<meta property="og:[^>]*\/>/g, "")
    .replace(/<meta name="twitter:[^>]*\/>/g, "")
    .replace(/<link rel="canonical"[^>]*\/>/g, "")
    .replace("</head>", `${meta}</head>`);
  await mkdir(join(dist, path), { recursive: true });
  await writeFile(join(dist, path, "index.html"), html, "utf8");
}
