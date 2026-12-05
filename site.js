const fontAwesomeStylesheet = document.createElement("link");
fontAwesomeStylesheet.rel = "stylesheet";
fontAwesomeStylesheet.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
document.head.append(fontAwesomeStylesheet);

const photo = (id, w = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;
const businessPhone = "+8801996107252";
const formattedBusinessPhone = "+880 1996 107252";
const whatsappUrl = `https://wa.me/${businessPhone.replace(/\D/g, "")}?text=Hello%2C%20I%27d%20like%20to%20discuss%20an%20architecture%20project.`;
const images = {
  hero: photo("photo-1600210492486-724fe5c67fb0", 2400),
  villa: photo("photo-1600607687939-ce8a6c25118c"),
  interior: photo("photo-1600210492486-724fe5c67fb0"),
  residence: photo("photo-1600566753086-00f18fb6b3ea"),
  tower: photo("photo-1486406146926-c627a92ad1ab"),
  home: photo("photo-1600607687920-4e2a09cf159d"),
  office: photo("photo-1497366754035-f200968a6e72"),
  landscape: photo("photo-1600585154340-be6161a56a0c"),
  blueprint: photo("photo-1503387762-592deb58ef4e"),
  apartment: photo("photo-1600566753190-17f0baa2a6c3"),
  exterior: photo("photo-1600607687920-4e2a09cf159d"),
  journal: photo("photo-1511818966892-d7d671e672a2"),
  sketch: photo("photo-1503387762-592deb58ef4e")
};
const services = [
  ["⌂", "Architectural Design", "A considered response to place, purpose and the way people live.", "Architectural design"],
  ["⌂", "Residential Design", "Homes shaped around light, landscape and everyday rituals.", "Residential design"],
  ["▥", "Commercial Design", "Distinctive spaces that bring people, work and ideas together.", "Commercial design"],
  ["◫", "Interior Design", "Warm, functional interiors with a clear point of view.", "Interior design"],
  ["◩", "Exterior Design", "Material, massing and detail working in quiet harmony.", "Exterior design"],
  ["◇", "3D Visualization", "Immersive visual studies that bring early ideas to life.", "3D visualization"],
  ["↗", "Renovation & Space Planning", "Renewing existing places with purpose and sensitivity.", "Renovation & space planning"],
  ["✳", "Architectural Consultancy", "Clear, collaborative guidance at every project stage.", "Architectural consultancy"]
];
const projects = [
  ["Residence in the Canopy", "Residential", "Concept portfolio · Location to be confirmed", "residence"],
  ["The Quiet House", "Residential", "Concept portfolio · Location to be confirmed", "home"],
  ["The City Exchange", "Commercial", "Concept portfolio · Location to be confirmed", "tower"],
  ["Lightwell Residence", "Interior", "Concept portfolio · Location to be confirmed", "interior"]
];
const categories = [
  ["Residential", "residence"], ["Commercial", "tower"], ["Apartments", "apartment"],
  ["Interior", "interior"], ["Exterior", "exterior"], ["Landscape", "landscape"]
];
const team = [
  ["Studio Profile 01", "Design Principal", "office"],
  ["Studio Profile 02", "Project Architect", "sketch"],
  ["Studio Profile 03", "Interior Designer", "interior"],
  ["Studio Profile 04", "Design Associate", "residence"]
];
const articles = [
  ["A quieter kind of modern living", "A look at material honesty, soft daylight and the spaces between.", "journal"],
  ["Designing for a changing climate", "Small decisions in orientation and landscape can shape a lighter footprint.", "landscape"],
  ["The enduring value of natural materials", "Texture, tactility and time: choosing materials that grow more beautiful.", "interior"]
];
const articleLinks = ["blog-details.html?article=living", "blog-details.html?article=climate", "blog-details.html?article=materials"];
const page = location.pathname.split("/").pop() || "index.html";
const isHome = page === "index.html" || page === "";
const pageInfo = {
  "about.html": ["About Us", "Architecture beyond expectations.", "Thoughtful architecture begins with listening—to people, place and possibility."],
  "services.html": ["Our Services", "Ideas made tangible.", "From first sketch to final detail, we bring clarity and care to every stage."],
  "service-details.html": ["Architectural Design", "A clear vision, carefully realized.", "A collaborative design service shaped around your aspirations, your site and the everyday life of the finished space."],
  "projects.html": ["Selected Projects", "Spaces. With purpose.", "A growing collection of architectural ideas, studies and project work."],
  "project-details.html": ["Residence in the Canopy", "A home in conversation with nature.", "An architectural concept exploring quiet materiality, filtered light and a generous relationship with its landscape."],
  "team.html": ["Our Team", "Many minds. One considered vision.", "A multidisciplinary studio, brought together by curiosity and a belief in thoughtful design."],
  "blog.html": ["Journal & Insights", "Thoughts on the spaces we share.", "Notes, observations and inspiration from architecture, interiors and the built environment."],
  "blog-details.html": ["A quieter kind of modern living", "The beauty of considered simplicity.", "An editorial perspective on creating spaces that feel both contemporary and enduring."],
  "contact.html": ["Contact Us", "Let's build something extraordinary.", "Tell us a little about what you have in mind. We would love to hear from you."]
};
function header() {
  const links = [["Home", "index.html"], ["About", "about.html"], ["Services", "services.html"], ["Projects", "projects.html"], ["Our Team", "team.html"], ["Blog", "blog.html"], ["Contact", "contact.html"]];
  return `<header class="site-header"><div class="nav-shell"><a class="brand" href="index.html" aria-label="Building Design & Architects home"><img src="logoFinal.png" alt="Building Design & Architects"></a><nav class="nav-links" id="primary-nav" aria-label="Main navigation">${links.map(([name, href]) => `<a href="${href}" ${page === href ? 'class="active" aria-current="page"' : ""}>${name}</a>`).join("")}</nav><a class="button nav-quote" href="contact.html">Get a Quote <span>↗</span></a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button></div></header>`;
}
function footer() {
  return `<footer class="site-footer">
    <div class="footer-grid">
      <div class="footer-about">
        <a href="index.html"><img class="footer-logo" src="logoFinal.png" alt="Building Design & Architects"></a>
        <p>Thoughtful design for a more meaningful built environment. A studio committed to clear ideas, careful collaboration and lasting places.</p>
        <div class="socials">
          <a href="https://www.instagram.com/" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
          <a href="https://www.linkedin.com/" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
          <a href="https://www.facebook.com/" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
          <a href="https://www.tiktok.com/" aria-label="TikTok"><i class="fa-brands fa-tiktok" aria-hidden="true"></i></a>
          <a href="https://www.youtube.com/" aria-label="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a>
          <a href="https://x.com/" aria-label="X"><i class="fa-brands fa-x-twitter" aria-hidden="true"></i></a>
          <a href="https://www.pinterest.com/" aria-label="Pinterest"><i class="fa-brands fa-pinterest-p" aria-hidden="true"></i></a>
        </div>
      </div>
      <div class="footer-col"><h3>Explore</h3><a href="about.html">About Us</a><a href="projects.html">Projects</a><a href="team.html">Our Team</a><a href="blog.html">Journal</a><a href="contact.html">Contact</a></div>
      <div class="footer-col"><h3>Expertise</h3><a href="services.html">Architectural Design</a><a href="services.html">Residential Design</a><a href="services.html">Interior Design</a><a href="services.html">3D Visualization</a><a href="service-details.html">View All Services</a></div>
      <div class="footer-col"><h3>Start a Conversation</h3><p>Phone and email details to be added.</p><p>Office address to be confirmed.</p><a href="contact.html">Make an enquiry ↗</a></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Building Design & Architects. All rights reserved.</span><span>Designed with intention.</span></div>
  </footer>
  <div class="floating-actions" aria-label="Quick links">
    <a class="floating-whatsapp" href="https://wa.me/?text=Hello%2C%20I%27d%20like%20to%20discuss%20an%20architecture%20project." target="_blank" rel="noreferrer" aria-label="Contact us on WhatsApp"><span class="action-label">WhatsApp</span><span class="action-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.86 9.86 0 0 0-8.42 15l-1.3 4.74 4.85-1.27A9.93 9.93 0 1 0 12.04 2Zm0 17.96a8.07 8.07 0 0 1-4.1-1.12l-.3-.18-2.88.76.77-2.8-.2-.3a8.03 8.03 0 1 1 6.71 3.64Zm4.42-6.02c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.52.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg></span></a>
    <button class="back-to-top" type="button" aria-label="Back to top" title="Back to top"><span class="action-label">Back to top</span><span class="action-icon">↑</span></button>
  </div>`;
}
function imageCard(item, i) {
  const [name, type, locationText, key] = item;
  return `<a class="project-card reveal" href="project-details.html" aria-label="View ${name} project"><img src="${images[key]}" alt="${name}, architectural concept" loading="lazy"><div class="project-info"><div><span>${type} · ${locationText}</span><h3>${name}</h3></div><b class="arrow">↗</b></div></a>`;
}
function serviceCards() {
  return services.map(([icon, title, description]) => `<article class="service-card reveal"><div class="service-icon" aria-hidden="true">${icon}</div><h3>${title}</h3><p>${description}</p><a class="text-link" href="service-details.html">Learn more <span>→</span></a></article>`).join("");
}
function articleCards() {
  return articles.map(([title, excerpt, image], i) => `<article class="blog-card reveal"><a class="blog-image" href="${articleLinks[i]}"><img src="${images[image]}" alt="${title}" loading="lazy"></a><div class="blog-meta">Architecture &amp; ideas · Journal</div><h3><a href="${articleLinks[i]}">${title}</a></h3><p>${excerpt}</p><a class="text-link" href="${articleLinks[i]}">Read article <span>→</span></a></article>`).join("");
}
function contactForm() {
  return `<form class="contact-form" id="contact-form"><div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" placeholder="Name" required></div><div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" placeholder="Email" required></div><div class="field"><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="Phone (optional)"></div><div class="field"><label for="type">Project type</label><select id="type" name="type"><option value="">Select a project type</option>${services.map(s => `<option>${s[1]}</option>`).join("")}</select></div><div class="field full"><label for="message">Tell us about your project</label><textarea id="message" name="message" placeholder="A few details about your project..." required></textarea></div><button class="button" type="submit">Send enquiry <span>↗</span></button><p class="form-status" role="status" aria-live="polite"></p></form>`;
}
function contactSection() {
  return `<section class="contact-band section-pad" id="contact"><div class="section-inner contact-grid"><div><div class="eyebrow">Start a conversation</div><h2 class="section-title">Let's build something extraordinary.</h2><p class="copy">Every meaningful place starts with a conversation. Share what you are imagining and we can take it from there.</p><div class="contact-details"><div class="contact-detail"><label>Call</label><p>Phone details to be added</p></div><div class="contact-detail"><label>Email</label><p>Email address to be added</p></div><div class="contact-detail"><label>Visit</label><p>Office address to be confirmed</p></div><a class="button button-outline" href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp us ↗</a></div></div>${contactForm()}</div></section><div class="map-placeholder" role="img" aria-label="Location map placeholder"><span>Studio location · map to be added</span></div>`;
}
function homePage() {
  return `${header()}<main>
    <section class="hero" id="home"><div class="hero-content"><div class="eyebrow">Building Design &amp; Architects</div><h1 class="serif">Designing spaces.<br>Creating legacies.</h1><p>Innovative architecture. Timeless design. A better tomorrow.</p><div class="hero-actions"><a class="button" href="projects.html">Explore our projects <span>↗</span></a><a class="button button-outline" href="contact.html">Get a consultation</a></div></div><div class="hero-index"><span>01</span> / 14</div><div class="hero-meta">Architecture · Interiors · Ideas</div></section>
    <section class="section-pad" id="about"><div class="section-inner about-grid"><div class="about-visual reveal"><img src="${images.villa}" alt="Contemporary residence framed by warm natural light" loading="lazy"><div class="image-caption">A practice built around possibility</div></div><div class="about-copy reveal"><div class="eyebrow">A little about us</div><h2 class="section-title">Architecture beyond expectations.</h2><p class="copy">We believe the best architecture does more than occupy a place—it gives it meaning. Our approach brings thoughtful planning, material sensitivity and a deep respect for the people who will call each space their own.</p><p class="copy">From first conversation to final detail, we work closely with clients to turn ambitious ideas into clear, enduring design.</p><a class="text-link" href="about.html">Discover our studio <span>→</span></a></div></div></section>
    <section class="stats" aria-label="Studio statistics"><div class="stat-grid">${[["—","Years of experience"],["—","Completed projects"],["—","Happy clients"],["—","Expert professionals"]].map(([n,l])=>`<div class="stat"><div class="stat-number">${n}</div><div class="stat-label">${l}</div></div>`).join("")}</div></section>
    <section class="section-pad services-section" id="services"><div class="section-inner"><div class="section-heading-row"><div><div class="eyebrow">What we do</div><h2 class="section-title">Design for every dimension.</h2></div><a class="text-link" href="services.html">Explore all services <span>→</span></a></div><div class="service-grid">${serviceCards()}</div></div></section>
    <section class="section-pad projects-section" id="projects"><div class="section-inner"><div class="section-heading-row"><div><div class="eyebrow">Selected work · concept portfolio</div><h2 class="section-title">Ideas taking shape.</h2><p class="copy">A selection of architectural concepts. Project information is illustrative and can be replaced with confirmed work.</p></div><a class="text-link" href="projects.html">View all projects <span>→</span></a></div><div class="project-grid">${projects.map(imageCard).join("")}</div><div class="project-section-end"><a class="button button-outline" href="projects.html">Explore the portfolio <span>↗</span></a></div></div></section>
    <section class="section-pad" id="categories"><div class="section-inner"><div class="eyebrow">A range of perspectives</div><h2 class="section-title">Spaces in every scale.</h2><div class="categories" role="group" aria-label="Filter project categories"><button class="category-btn active" data-filter="all">All spaces</button>${categories.map(([c])=>`<button class="category-btn" data-filter="${c.toLowerCase()}">${c}</button>`).join("")}</div><div class="category-gallery">${categories.map(([c,key])=>`<a class="category-tile" data-category="${c.toLowerCase()}" href="projects.html"><img src="${images[key]}" alt="${c} architecture" loading="lazy"><span>${c} ↗</span></a>`).join("")}</div></div></section>
    <section class="section-pad process-section" id="process"><div class="section-inner"><div class="eyebrow">From first thought to finished place</div><h2 class="section-title">A process built on collaboration.</h2><div class="process-grid">${[["01","Initial consultation","We listen closely and learn what matters most to you."],["02","Concept development","We explore possibilities and find a clear design direction."],["03","Architectural planning","We shape a coordinated plan around your site and needs."],["04","Design & visualization","We refine the details and help you see the idea clearly."],["05","Final delivery","We prepare a considered design package for the next stage."]].map(([n,h,p])=>`<article class="process-step reveal"><div class="process-no">${n}</div><h3>${h}</h3><p>${p}</p></article>`).join("")}</div></div></section>
    <section class="section-pad" id="why"><div class="section-inner why-grid"><div class="why-photo reveal"><img src="${images.office}" alt="Light-filled architecture studio workspace" loading="lazy"></div><div class="why-content reveal"><div class="eyebrow">The difference is in the details</div><h2 class="section-title">Good design is felt, every day.</h2><p class="copy">We pair imagination with rigor, creating spaces that are beautiful to look at and thoughtful to live in.</p><div class="why-list">${[["01","Innovative design solutions"],["02","Client-centered approach"],["03","Attention to detail"],["04","Functional architecture"],["05","Quality commitment"],["06","Professional expertise"]].map(([n,t])=>`<div class="why-item"><b>${n}</b><div><h3>${t}</h3><p>Carefully considered at every project stage.</p></div></div>`).join("")}</div></div></div></section>
    <section class="section-pad team-section" id="team"><div class="section-inner"><div class="section-heading-row"><div><div class="eyebrow">People &amp; perspective</div><h2 class="section-title">A collective eye for detail.</h2></div><a class="text-link" href="team.html">Meet the studio <span>→</span></a></div><div class="team-grid">${team.map(([name,role,key])=>`<article class="team-card reveal"><img src="${images[key]}" alt="Editable placeholder profile image" loading="lazy"><h3>${name}</h3><p>${role}</p><div class="placeholder-label">Editable profile placeholder</div></article>`).join("")}</div></div></section>
    <section class="section-pad testimonial-section" id="testimonials"><div class="section-inner testimonial-wrap"><div class="eyebrow" style="justify-content:center">In their words</div><h2 class="section-title">A shared vision, brought to life.</h2><div class="quote-mark">“</div><blockquote class="quote-text" id="quote-text">Client testimonial placeholder. Replace this sample with approved feedback from a real client.</blockquote><div class="quote-name" id="quote-name">Placeholder Client</div><div class="quote-role" id="quote-role">Testimonial placeholder</div><div class="slider-controls"><button type="button" aria-label="Previous testimonial" data-slide="-1">←</button><button type="button" aria-label="Next testimonial" data-slide="1">→</button></div></div></section>
    <section class="section-pad" id="journal"><div class="section-inner"><div class="section-heading-row"><div><div class="eyebrow">Ideas &amp; perspectives</div><h2 class="section-title">Notes from the studio.</h2></div><a class="text-link" href="blog.html">Visit the journal <span>→</span></a></div><div class="blog-grid">${articleCards()}</div></div></section>
    ${contactSection()}</main>${footer()}`;
}
function innerHero(title, subtitle) {
  return `<section class="inner-hero"><div class="inner-hero-content"><div class="breadcrumbs"><a href="index.html">Home</a> &nbsp; / &nbsp; ${title}</div><h1>${title}</h1><p>${subtitle}</p></div></section>`;
}
function aboutPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<section class="section-pad"><div class="section-inner inner-split"><img src="${images.villa}" alt="Contemporary architecture in natural surroundings" loading="lazy"><div class="detail-copy"><div class="eyebrow">Our philosophy</div><h2>${heading}</h2><p>We are an architecture and design studio focused on spaces that feel considered, welcoming and enduring. Every project begins with a conversation—about the people, the place and the possibilities ahead.</p><p>Our process is grounded in curiosity and collaboration. We ask thoughtful questions, test ideas carefully and bring clarity to each decision, so the finished design feels unmistakably yours.</p><a class="button" href="contact.html">Start a conversation ↗</a></div></div></section><section class="stats"><div class="stat-grid">${["Years of experience","Completed projects","Happy clients","Expert professionals"].map(x=>`<div class="stat"><div class="stat-number">—</div><div class="stat-label">${x}</div></div>`).join("")}</div></section><section class="section-pad"><div class="section-inner"><div class="eyebrow">How we work</div><h2 class="section-title">A studio for considered ideas.</h2><div class="why-list">${["Listen with intention","Design with purpose","Collaborate with care","Deliver with clarity"].map((x,i)=>`<div class="why-item"><b>0${i+1}</b><div><h3>${x}</h3><p>Thoughtful decisions from the first conversation onward.</p></div></div>`).join("")}</div></div></section></main>${footer()}`;
}
function servicesPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<section class="section-pad services-section"><div class="section-inner"><div class="eyebrow">Our expertise</div><h2 class="section-title">${heading}</h2><div class="service-grid">${serviceCards()}</div></div></section><section class="section-pad"><div class="section-inner inner-split"><div class="detail-copy"><div class="eyebrow">A joined-up approach</div><h2>One considered process, from first idea onward.</h2><p>Our services can support a project from a first feasibility conversation through design development and visual storytelling. We shape the right scope together, based on the needs of your project.</p><a class="button" href="contact.html">Discuss your project ↗</a></div><img src="${images.blueprint}" alt="Architectural drawing and design process" loading="lazy"></div></section></main>${footer()}`;
}
function serviceDetailPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<section class="section-pad"><div class="section-inner inner-split"><div><img src="${images.sketch}" alt="Architectural concept drawing" loading="lazy"></div><div class="detail-copy"><div class="eyebrow">Service details</div><h2>${heading}</h2><p>Every successful design starts with a strong understanding of the people who will use it and the place it will occupy. We explore context, brief and ambition before developing a cohesive architectural response.</p><p>Through collaborative reviews and clear visual communication, we make the design journey engaging and help each decision build toward a resolved whole.</p><ul class="detail-list"><li>Brief and site understanding</li><li>Concept options and design direction</li><li>Spatial planning and material studies</li><li>Visual communication and coordination</li></ul><a class="button" href="contact.html">Enquire about this service ↗</a></div></div></section><section class="section-pad services-section"><div class="section-inner"><div class="eyebrow">Related capabilities</div><h2 class="section-title">More ways we can help.</h2><div class="service-grid">${serviceCards()}</div></div></section></main>${footer()}`;
}
function projectsPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<section class="section-pad projects-section"><div class="section-inner"><div class="section-heading-row"><div><div class="eyebrow">Concept portfolio</div><h2 class="section-title">${heading}</h2><p class="copy">These visuals and project details are illustrative placeholders. Replace them with confirmed studio work before publication.</p></div></div><div class="project-grid">${[...projects,...projects.slice(0,2)].map(imageCard).join("")}</div></div></section></main>${footer()}`;
}
function projectDetailPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<img class="article-hero" src="${images.residence}" alt="Architectural residence concept" loading="lazy"><section class="section-pad"><div class="section-inner inner-split"><div class="detail-copy"><div class="eyebrow">Residential · Concept portfolio</div><h2>${heading}</h2><p>This portfolio entry is a design concept placeholder. Add verified project details, location, collaborators and project photography before using this as a completed project case study.</p><ul class="detail-list"><li>Project type: residential concept</li><li>Location: to be confirmed</li><li>Project status: illustrative placeholder</li></ul></div><div class="detail-copy"><div class="eyebrow">Design approach</div><p>Layers of natural material, filtered daylight and a measured relationship with the landscape guide the concept. The architecture aims to create a calm, generous home that feels rooted in its setting.</p><p>Project-specific scope and technical information can be added here when confirmed.</p><a class="button" href="contact.html">Discuss a similar project ↗</a></div></div></section></main>${footer()}`;
}
function teamPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<section class="section-pad team-section"><div class="section-inner"><div class="eyebrow">Studio profiles</div><h2 class="section-title">${heading}</h2><p class="copy">Profile names, roles and images below are editable placeholders—not actual staff profiles.</p><div class="team-grid" style="margin-top:40px">${[...team,...team].map(([name,role,key],i)=>`<article class="team-card reveal"><img src="${images[key]}" alt="Placeholder image for studio profile ${i+1}" loading="lazy"><h3>${name}</h3><p>${role}</p><div class="placeholder-label">Replace with confirmed team profile</div></article>`).join("")}</div></div></section></main>${footer()}`;
}
function blogPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<section class="section-pad"><div class="section-inner"><div class="eyebrow">Recent notes</div><h2 class="section-title">${heading}</h2><div class="blog-grid">${articleCards()}</div></div></section></main>${footer()}`;
}
function blogDetailPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}<img class="article-hero" src="${images.journal}" alt="Architectural detail in natural light" loading="lazy"><article class="section-pad"><div class="article-body"><div class="article-meta">Architecture &amp; ideas · Editorial placeholder</div><p class="article-lead">The spaces we return to are rarely the loudest. They are the ones that make room for light, bring texture into everyday life and feel quietly connected to their surroundings.</p><h2>${heading}</h2><p>Modern living does not have to mean more. It can mean a more considered relationship between rooms, a view framed at just the right moment, or a material that feels better with every passing year.</p><p>For designers, this asks for close attention to context and care in the smallest decisions. Orientation, proportion, the balance between openness and privacy—each choice contributes to the atmosphere of a place.</p><h2>Make room for what matters</h2><p>When a design begins with the rhythms of real life, beauty and function can reinforce one another. The result is not a style to follow but a place that feels natural to inhabit. This sample editorial is placeholder content and should be reviewed and replaced before publishing.</p><a class="text-link" href="blog.html">Back to the journal <span>→</span></a></div></article></main>${footer()}`;
}
function contactPage() {
  const [title, heading, desc] = pageInfo[page];
  return `${header()}<main>${innerHero(title, desc)}${contactSection()}</main>${footer()}`;
}
const renderers = {
  "about.html": aboutPage, "services.html": servicesPage, "service-details.html": serviceDetailPage,
  "projects.html": projectsPage, "project-details.html": projectDetailPage, "team.html": teamPage,
  "blog.html": blogPage, "blog-details.html": blogDetailPage, "contact.html": contactPage
};
document.getElementById("app").innerHTML = isHome ? homePage() : (renderers[page] || aboutPage)();
function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
    document.querySelector(".site-header")?.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.querySelector(".site-header")?.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  }));
  document.addEventListener("pointerdown", event => {
    if (!nav?.classList.contains("open")) return;
    if (nav.contains(event.target) || toggle?.contains(event.target)) return;
    nav.classList.remove("open");
    document.querySelector(".site-header")?.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !nav?.classList.contains("open")) return;
    nav.classList.remove("open");
    document.querySelector(".site-header")?.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
    toggle?.focus();
  });
  const headerEl = document.querySelector(".site-header");
  const updateHeader = () => headerEl?.classList.toggle("scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}
function setupAnimations() {
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add("visible"));
  if (document.querySelector(".hero-content") && window.gsap && window.ScrollTrigger && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-content > *", { y: 25, opacity: 0, duration: 1, stagger: .13, ease: "power2.out", delay: .12 });
  }
}
function setupFilters() {
  const buttons = document.querySelectorAll(".category-btn");
  const tiles = document.querySelectorAll(".category-tile");
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    tiles.forEach(tile => tile.classList.toggle("hidden-filter", filter !== "all" && tile.dataset.category !== filter));
  }));
}
function setupSlider() {
  const quote = document.getElementById("quote-text");
  const name = document.getElementById("quote-name");
  if (!quote || !name) return;
  const slides = [
    ["Client testimonial placeholder. Replace this sample with approved feedback from a real client.", "Placeholder Client", "Testimonial placeholder"],
    ["Sample review placeholder. Add genuine client feedback here only after written approval.", "Client profile placeholder", "Replace with verified designation"]
  ];
  let current = 0;
  document.querySelectorAll("[data-slide]").forEach(button => button.addEventListener("click", () => {
    current = (current + Number(button.dataset.slide) + slides.length) % slides.length;
    quote.textContent = slides[current][0];
    name.textContent = slides[current][1];
    document.getElementById("quote-role").textContent = slides[current][2];
  }));
}
function setupForm() {
  document.getElementById("contact-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const status = event.currentTarget.querySelector(".form-status");
    status.textContent = "Thank you. This demo form is not connected yet—please add your preferred enquiry email or form endpoint.";
    event.currentTarget.reset();
  });
}
function setupFloatingActions() {
  const button = document.querySelector(".back-to-top");
  const actions = document.querySelector(".floating-actions");
  if (!button || !actions) return;
  document.querySelector(".floating-whatsapp")?.setAttribute("href", whatsappUrl);
  const imo = document.createElement("a");
  imo.className = "floating-imo";
  imo.href = "imo://";
  imo.title = "Open IMO";
  imo.setAttribute("aria-label", "Open IMO Messenger");
  imo.innerHTML = '<span class="action-label">IMO</span><span class="action-icon"><img class="imo-icon" src="imo-icon-transparent.png" alt=""></span>';
  actions.insertBefore(imo, button);
  const updateVisibility = () => button.classList.toggle("visible", window.scrollY > 320);
  updateVisibility();
  window.addEventListener("scroll", updateVisibility, { passive: true });
  button.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  });
}
function setupContactChannels() {
  document.querySelector(".contact-details .button-outline")?.setAttribute("href", whatsappUrl);
  document.querySelectorAll(".contact-detail").forEach(detail => {
    if (detail.querySelector("label")?.textContent.trim() !== "Call") return;
    detail.querySelector("label").textContent = "Phone · WhatsApp · IMO";
    detail.querySelector("p").innerHTML = `<a href="tel:${businessPhone}">${formattedBusinessPhone}</a>`;
  });
  const footerPhone = document.querySelector(".footer-col:last-child p");
  if (footerPhone) footerPhone.innerHTML = `Phone · WhatsApp · IMO: <a href="tel:${businessPhone}">${formattedBusinessPhone}</a>`;
}
setupNavigation();
setupAnimations();
setupFilters();
setupSlider();
setupForm();
setupFloatingActions();
setupContactChannels();
