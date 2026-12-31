import { mkdir, writeFile, readFile, access } from 'node:fs/promises';

const origin = 'https://bluskrew.media';
const slug = 'shardae-robinson-in-her-own-words';
const path = '/news/' + slug + '/';
const url = origin + path;
const title = 'Shardae Robinson: In Her Own Words';
const description = 'Minnesota multimedia journalist Shardae Robinson discusses Power 104.7, The Wake Up, local artists and her vision for DaeTV Network.';
const dek = 'Beyond the microphone, the Minnesota multimedia journalist, recording artist and entrepreneur is building something bigger than herself.';
const date = '2026-12-31';
const instagram = 'https://www.instagram.com/daetvnetwork/';
const portrait = '/images/news/shardae-robinson-portrait.webp';
const studio = '/images/news/shardae-robinson-power-1047.webp';
const logo = '/images/news/daetv-network-logo.webp';
const portraitAlt = 'Shardae Robinson wearing a royal blue blazer';
const studioAlt = 'Shardae Robinson at the microphone and mixing console in the Power 104.7 radio studio';
const logoAlt = 'DaeTV Network logo';
for (const asset of [portrait, studio, logo]) await access('dist' + asset);
const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const css = "*{box-sizing:border-box}html{color-scheme:dark}body{margin:0;background:#07111f;color:#f4f7fb;font-family:Arial,sans-serif}a{color:#8cdaff;text-underline-offset:4px}nav,footer{max-width:1120px;margin:auto;padding:24px;display:flex;gap:24px;flex-wrap:wrap;border-bottom:1px solid #263748}nav .brand{margin-right:auto;font-weight:800;color:white;text-decoration:none}main{max-width:1120px;margin:auto;padding:48px 24px 72px}header,.body{max-width:760px;margin:auto}h1{font-size:clamp(2.2rem,5vw,3.8rem);line-height:1.08;letter-spacing:-.035em}h2{font-size:1.65rem;margin-top:48px}.eyebrow{color:#8cdaff;font-size:.8rem;letter-spacing:.15em;text-transform:uppercase;font-weight:bold}.dek{font-size:1.25rem;color:#c3d2e1;line-height:1.6}.byline{color:#b3c4d4;font-size:.9rem}.hero{max-width:650px;margin:32px auto}.hero img{display:block;width:100%;height:auto;border-radius:10px}.body p{font-size:1.12rem;line-height:1.85;margin:0 0 24px}.honor,.event{padding:24px;background:#102133;border:1px solid #263748;border-radius:10px;margin:32px 0}.honor{text-align:center}.share{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px;padding:24px 0;border-top:1px solid #263748}.share a,.share button,.button{display:inline-block;border:1px solid #42617b;background:#10273a;color:white;padding:12px 18px;border-radius:6px;text-decoration:none;font:inherit;cursor:pointer}.share button[hidden]{display:none}a:focus-visible,button:focus-visible{outline:3px solid #8cdaff;outline-offset:5px}li{line-height:1.65;margin:8px 0;overflow-wrap:anywhere}footer{border-top:1px solid #263748;border-bottom:0}@media(max-width:600px){main{padding:28px 20px 48px}.body p{font-size:1.04rem}.share a,.share button{flex:1;text-align:center}}.body blockquote{margin:28px 0;padding:16px 24px;border-left:4px solid #8cdaff;background:#102133;color:#f4f7fb;font-size:1.2rem;line-height:1.65}.hero figcaption{color:#b3c4d4;font-size:.85rem;margin-top:10px}.body h2{line-height:1.25}.body figure{max-width:540px;margin:32px auto}.body figure img{width:100%;height:auto;display:block;border-radius:10px}.body figure.logo{max-width:360px}.body figcaption{color:#b3c4d4;font-size:.85rem;line-height:1.5;margin-top:10px}";
const articleBody = `
<p>There is something revealing about a person who continues speaking into a microphone when the listener count reads zero. No applause. No immediate validation. Just conviction, preparation and the belief that somebody, somewhere, will eventually tune in.</p>
<p>For Shardae Robinson, that is part of the journey.</p>
<p>As the voice behind <em>The Wake Up</em> on Power 104.7, Robinson is carving out her own space within Minnesota’s media landscape. But reducing her identity to that of a morning radio host would overlook the artist, entrepreneur, mother and visionary behind the microphone.</p>
<p>In a conversation with Blu’s Krew Media, Robinson spoke candidly about her upbringing, professional development, the politics of local entertainment, her responsibility to the culture and a vision that extends far beyond radio.</p>

<h2>More Than a Radio Personality</h2>
<p>When asked who she is in her own words, Robinson described herself as a multimedia journalist who enjoys being both in front of and behind the camera, and someone who loves storytelling through journalism and music.</p>
<p>Storytelling is the common thread connecting her creative endeavors. Whether delivering news, interviewing personalities or recording music, Robinson finds herself drawn to communication and expression.</p>
<p>Behind that creativity is a woman whose upbringing continues to influence her ambitions. Raised by her aunt and surrounded by a village that helped guide her through difficult circumstances, Robinson learned early the importance of resilience and community.</p>
<p>Her desire to create a better life for herself and her child remains a driving force.</p>
<blockquote>“It’s really more so me influencing myself to keep pushing.”</blockquote>

<h2>Learning to Trust the Process</h2>
<p>Among Robinson’s greatest professional influences is Minnesota journalist Georgia Fort, whose approach to journalism and leadership has helped shape Robinson’s understanding of her own potential.</p>
<p>She admires Fort’s willingness to put boots on the ground, pursue meaningful stories and find ways to execute her vision despite obstacles. Perhaps the most important lesson, however, has been patience.</p>
<p>Robinson recalled an opportunity to become a station manager approximately two years ago. Although she did not receive the position, she now recognizes how much professional growth has taken place since then.</p>
<blockquote>“I’ve grown so much in leadership. I’ve grown so much in time management.”</blockquote>
<p>Rather than allowing disappointment to define her, Robinson used the experience to develop skills that would better prepare her for future leadership opportunities.</p>
<blockquote>“Just because there’s things that we want does not mean that we need them right then and there.”</blockquote>
<p>For Robinson, trusting the process is not simply an inspirational phrase. It is a lesson she has experienced firsthand.</p>

<h2>Community Is Not Optional</h2>
<p>Minnesota’s entertainment industry frequently discusses the importance of community, but Robinson sees it as something deeper than networking, collaborations or social media engagement.</p>
<blockquote>“A venue is not a venue without filling it with people and putting somebody on that stage who the people want to hear.”</blockquote>
<p>Artists, promoters, radio stations, venues and audiences all depend on one another. Without that interconnected support system, individual success becomes increasingly difficult to sustain.</p>
<p>Personally, Robinson acknowledges that she is still building her own circle, searching for people who share her values, support her ambitions and hold her accountable.</p>
<p>She is equally candid about choosing solitude over surrounding herself with people who may not have her best interests at heart. Professionally, however, she believes Minnesota’s entertainment community must recognize its collective potential.</p>
<blockquote>“We all have to, in some form, be a community to make that happen.”</blockquote>

<h2>Gatekeeping or Protecting the Culture?</h2>
<p>One of the most candid moments of our conversation came when Robinson addressed a word that often carries a negative reputation within the entertainment industry: gatekeeper.</p>
<p>She does not necessarily reject the label. She compares gatekeeping to possessing a superpower, one that can be used for good or bad.</p>
<p>For Robinson, having access to a platform does not mean she is obligated to provide unrestricted access to everyone who requests it.</p>
<blockquote>“Being a gatekeeper also means protecting something.”</blockquote>
<p>She views her position as a responsibility to protect the credibility and value of what she has helped build.</p>
<blockquote>“If I let any and everybody in, anybody and everybody can mess it up.”</blockquote>
<p>It is a perspective that challenges a familiar conversation within Minnesota’s music scene. Where does maintaining professional standards end and restricting opportunity begin? And who determines what those standards should be?</p>
<p>Robinson acknowledges that she has received criticism from people who believe she should provide greater access to her platform, as well as encouragement from those who believe she is right to protect it. Her position has also helped her become more assertive, establishing boundaries that she previously struggled to maintain.</p>

<h2>When Strangers Support You More Than Home</h2>
<p>For many independent creatives, one of the most frustrating experiences is receiving recognition outside their hometown while struggling to generate the same enthusiasm locally.</p>
<p>Robinson understands that frustration. During our conversation, we discussed the experience of Minnesota artists receiving international radio exposure while still fighting for recognition at home.</p>
<p>Robinson shared a similar experience with her own content, explaining that videos posted to Instagram can attract considerable engagement while the same content receives significantly less attention from her personal Facebook network.</p>
<p>In her view, familiarity, envy and competition can sometimes interfere with genuine support. Whether the underlying issue is competition, complacency or something else entirely, her experience raises an important question for Minnesota’s creative community:</p>
<p>How can we expect the rest of the world to recognize our talent if we are reluctant to recognize one another?</p>

<h2>A Journalist Without the Traditional Roadmap</h2>
<figure><img src="${studio}" alt="${studioAlt}" width="900" height="1600" loading="lazy" decoding="async"><figcaption>Shardae Robinson in the Power 104.7 studio. Photo provided by Shardae Robinson; orientation corrected.</figcaption></figure>
<p>Robinson’s journey into journalism did not begin with a college degree or formal journalism training. Instead, she learned through observation, research, mentorship and hands-on experience.</p>
<blockquote>“I tell people all the time I graduated from YouTube University.”</blockquote>
<p>English and language arts were among her favorite subjects in high school. Today, she applies those foundational skills while continuing to develop her understanding of journalism through practical experience.</p>
<p>But being self-taught does not mean abandoning professional standards. Robinson emphasizes the importance of research, fact-checking, articulation and understanding the difference between expressing an opinion and presenting an informed argument.</p>
<p>She also welcomes constructive criticism from listeners, recognizing that improving her delivery is part of becoming a stronger communicator. When asked whether radio had watered down her personality, she was quick to reject the idea.</p>
<blockquote>“If anything, I think it’s made me more professional.”</blockquote>
<p>For Robinson, authenticity and professionalism are not mutually exclusive. Learning how to communicate effectively without losing her identity remains part of her development.</p>

<h2>When Nobody Is Listening</h2>
<p>The public often sees the interviews, viral clips, celebrity encounters and opportunities associated with entertainment media. What it rarely sees is the work that happens when the cameras are off.</p>
<p>For Robinson, the end of her morning broadcast does not mark the end of her workday. There are stories to research, interviews to coordinate, footage to edit and new ways to engage the community.</p>
<blockquote>“I’m always working.”</blockquote>
<p>She described deliberately taking the final ten business days of the year off for a mental reset after spending much of the year working beyond her scheduled broadcast hours.</p>
<p>She also spoke candidly about times when her real-time listener counter displayed zero. The figure describes the counter she was viewing, not a verified measure of the station’s total audience.</p>
<blockquote>“Seeing that number 0 doesn’t discourage me. It just pushes me to go harder.”</blockquote>
<p>Her commitment is not rooted solely in recognition. It comes from finally having the opportunity to pursue something she has wanted to do for much of her life.</p>
<p>The glamour may attract people to entertainment media, but the work determines who stays.</p>

<h2>A Greater Responsibility in 2027</h2>
<p>Looking ahead, Robinson wants to use her platform more intentionally to support Minnesota’s independent artists. She believes radio stations have a meaningful responsibility in helping introduce local talent to broader audiences.</p>
<blockquote>“Are you going to push it out to the people? Are you going to put it on social media? Are you going to play it in rotation? Or are you just going to sit on it?”</blockquote>
<p>For Robinson, the conversation is not simply about collecting music from independent artists. It is about what media personalities and radio stations choose to do with the music they receive.</p>
<p>That responsibility extends beyond entertainment. Robinson also wants to bring more politicians, community leaders and meaningful discussions about Minnesota issues onto her platform.</p>
<p>Her vision is not simply to attract more listeners. It is to make the platform increasingly relevant to the community it serves.</p>

<h2>Building a Network Bigger Than Herself</h2>
<p>Perhaps the most significant revelation of our conversation came when Robinson was asked what nobody ever thinks to ask her. Her answer was about the future of <em>The Wake Up</em>.</p>
<blockquote>“I want to take The Wake Up to the point to where it’s still able to run without me having to be the face of it.”</blockquote>
<p>Broadcasting Monday through Friday from 8 a.m. to 10 a.m., according to Robinson, requires a considerable commitment. While Robinson loves radio, she also recognizes that her daily responsibilities can limit opportunities to pursue other forms of media.</p>
<p>She wants to develop additional hosts, explore syndication, expand into podcasting, cover concerts and pursue more boots-on-the-ground entertainment journalism.</p>
<p>At the center of that vision is <a href="${instagram}" target="_blank" rel="noopener noreferrer">DaeTV Network</a>, the larger media brand under which <em>The Wake Up</em> operates.</p>
<figure class="logo"><a href="${instagram}" target="_blank" rel="noopener noreferrer"><img src="${logo}" alt="${logoAlt}" width="828" height="696" loading="lazy" decoding="async"></a><figcaption>DaeTV Network logo provided by Shardae Robinson.</figcaption></figure>
<p>Robinson looks toward platforms such as the Oprah Winfrey Network, BET and Netflix as examples of what she ultimately wants to build: a destination where multiple creators, personalities, podcasts and original productions can find a home.</p>
<blockquote>“It was never supposed to just be me.”</blockquote>
<p>There is an important distinction between building a career and building a company. A career can depend entirely on the presence of one individual. A company, when structured effectively, can create opportunities for others while continuing to grow beyond its founder’s daily involvement.</p>
<p>Robinson is thinking beyond her career as a radio personality. She is thinking about ownership, infrastructure and creating a home for other creatives.</p>

<h2>The Artist Is Still Here</h2>
<p>Although radio has become a significant part of her public identity, Robinson has not abandoned music. In fact, she acknowledges that her commitment to journalism has overshadowed some of her other creative talents.</p>
<p>Between researching stories, writing material for radio and maintaining her daily broadcast schedule, finding time to return to the recording studio has become increasingly difficult.</p>
<p>She has unreleased material and intends to bring more music forward in 2027. However, she refuses to release records simply to maintain visibility or satisfy an industry increasingly driven by constant content.</p>
<blockquote>“I want to drop things when it means the most to me.”</blockquote>
<p>For Robinson, music remains personal. She wants her releases to reflect a genuine connection to what she creates, rather than an obligation to feed an already crowded marketplace.</p>
<p>Finding the balance between her responsibilities as a journalist, entrepreneur and recording artist is part of her next chapter.</p>

<h2>Beyond the Microphone</h2>
<p>Throughout our conversation, one thing became increasingly clear: Shardae Robinson does not want her legacy to begin and end with a morning radio show.</p>
<p>She wants to create opportunities, develop talent, tell meaningful stories and build a media network capable of accommodating ambitions beyond her own.</p>
<p>Her story is not one of overnight success or a finished destination. It is about preparation, persistence, ownership and the willingness to continue working before the audience arrives.</p>
<p>Minnesota has no shortage of talented personalities. What it needs are more people willing to build sustainable platforms where that talent can be discovered, developed and heard.</p>
<p>Robinson intends to be one of those builders.</p>
<p>And for her, the microphone is only the beginning.</p>`;
const schema = {'@context':'https://schema.org','@type':'NewsArticle',headline:title,description,datePublished:date,dateModified:date,author:{'@type':'Person',name:'AJ Harris',url:origin+'/aj/'},publisher:{'@type':'Organization',name:'Blu’s Krew Media',url:origin},image:[origin+portrait,origin+studio,origin+logo],mainEntityOfPage:{'@type':'WebPage','@id':url},articleSection:'Culture & Personalities',articleBody:articleBody.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()};
const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Blu’s Krew Media</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}"><link rel="icon" href="/favicon.svg">
<meta property="og:type" content="article"><meta property="og:site_name" content="Blu’s Krew Media"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin+portrait}"><meta property="og:image:secure_url" content="${origin+portrait}"><meta property="og:image:type" content="image/webp"><meta property="og:image:width" content="900"><meta property="og:image:height" content="1600"><meta property="og:image:alt" content="${portraitAlt}"><meta property="article:published_time" content="${date}"><meta property="article:author" content="${origin}/aj/">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${origin+portrait}"><meta name="twitter:image:alt" content="${portraitAlt}"><style>${css}</style><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
<body><nav aria-label="Main navigation"><a class="brand" href="/">Blu’s Krew</a><a href="/news/">News</a><a href="/events/">Events</a><a href="/about/">About</a></nav><main><article><header><p class="eyebrow">Culture &amp; Personalities · Minnesota Media</p><h1>${esc(title)}</h1><p class="dek">${esc(dek)}</p><p class="byline">By <a href="/aj/">AJ Harris</a> | Blu’s Krew Media | <time datetime="${date}">December 31, 2026</time></p></header>
<figure class="hero"><img src="${portrait}" alt="${portraitAlt}" width="900" height="1600" fetchpriority="high"><figcaption>Shardae Robinson. Photo provided by Shardae Robinson.</figcaption></figure><div class="body">${articleBody}
<h2>Connect with Shardae Robinson</h2><ul><li><a href="${instagram}" target="_blank" rel="noopener noreferrer">DaeTV Network on Instagram (@daetvnetwork)</a></li><li>Listen to <em>The Wake Up</em>: Monday through Friday, 8 a.m. to 10 a.m. on Power 104.7 (schedule as shared in the interview).</li></ul>
<p class="byline">Original reporting based on Blu’s Krew Media’s interview with Shardae Robinson. Part of our editorial series highlighting individuals shaping Minnesota’s culture, entertainment, business and community.</p>
<div class="share" aria-label="Share this article"><a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer">Share on Facebook</a><button id="copy-link" type="button">Copy article link</button><button id="native-share" type="button" hidden>Share article</button></div><p id="share-status" role="status"></p><a href="/news/">More Blu’s Krew news →</a></div></article></main>
<footer>© 2026 Blu’s Krew Media · <a href="/about/">About the publisher</a></footer>
<script>const url=${JSON.stringify(url)},title=${JSON.stringify(title)};const status=document.getElementById('share-status');document.getElementById('copy-link').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url);status.textContent='Article link copied.'}catch{status.textContent='Copy this link: '+url}});const native=document.getElementById('native-share');if(navigator.share){native.hidden=false;native.addEventListener('click',async()=>{try{await navigator.share({title,url})}catch(e){if(e.name!=='AbortError')status.textContent='Share this link: '+url}})}</script></body></html>`;
const card = `<article class="card"><a href="${path}"><img src="${portrait}" alt="${portraitAlt}" width="900" height="1600" style="object-fit:contain;background:#07111f" loading="lazy"></a><div><p class="eyebrow">December 31, 2026 · Culture &amp; Personalities</p><h2><a href="${path}">${esc(title)}</a></h2><p>${esc(description)}</p><a class="button" href="${path}">Read the story →</a></div></article>`;
await mkdir('dist/news/' + slug, {recursive:true});
await writeFile('dist/news/' + slug + '/index.html', page);
const news = await readFile('dist/news/index.html', 'utf8');
if (!news.includes('<article class="card">')) throw Error('News card insertion point missing');
if (!news.includes(path)) await writeFile('dist/news/index.html', news.replace('<article class="card">', card + '<article class="card">'));
console.log('Built Shardae Robinson feature with SEO and sharing metadata.');
