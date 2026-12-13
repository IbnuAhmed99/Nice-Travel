import Image from "next/image";
import Link from "next/link";

const services = [
  { icon: "✈", number: "01", title: "Flight booking", text: "Compare routes, plan your itinerary and get support from enquiry to take-off.", tone: "blue" },
  { icon: "☾", number: "02", title: "Umrah journeys", text: "Thoughtfully arranged packages, practical guidance and support for your pilgrimage.", tone: "cyan" },
  { icon: "◎", number: "03", title: "Holiday packages", text: "Discover memorable destinations with travel plans shaped around your needs.", tone: "navy" },
  { icon: "▤", number: "04", title: "Visa assistance", text: "Understand application steps and get organised support for your travel documents.", tone: "sky" },
];

const benefits = [
  ["One helpful travel partner", "Flights, holidays, visas and Umrah support in one place."],
  ["Guidance at every stage", "Clear communication before, during and after your journey."],
  ["Plans with people in mind", "Practical travel support shaped around your goals."],
];

export default function Home() {
  return (
    <main className="public-site">
      <header className="site-header">
        <Link href="/" className="brand-logo" aria-label="Nice Tour and Travel home">
          <Image src="/nice-travel-logo.svg" alt="Nice Tour and Travel" width={190} height={61} priority />
        </Link>
        <nav aria-label="Main navigation">
          <a href="#services">Our services</a><a href="#about">Why Nice</a><a href="#contact">Contact</a>
        </nav>
        <Link className="header-cta" href="/contact">Plan your journey <span>↗</span></Link>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> NICE TOUR &amp; TRAVEL · GO WITH CONFIDENCE</div>
          <h1>Make the world<br />feel <span>closer.</span></h1>
          <p>From the first idea to the journey home, Nice Travel brings flights, holidays, visa assistance and Umrah support together with care.</p>
          <div className="hero-actions"><a className="button-primary" href="#services">Explore our services <span>↗</span></a><a className="text-link" href="#about">Discover Nice <span>→</span></a></div>
          <div className="hero-proof"><span className="proof-icon">✦</span><span><b>Travel with confidence</b><small>Thoughtful support, every step of the way</small></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" />
          <div className="visual-wash" />
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
          <div className="floating-card destination-card"><span className="mini-icon">✈</span><span><small>YOUR NEXT CHAPTER</small><b>Starts somewhere new.</b></span></div>
          <div className="floating-card journey-card"><span className="journey-dot" /><span><small>MADE FOR YOUR JOURNEY</small><b>Plan. Prepare. Explore.</b></span></div>
          <div className="hero-vertical">NICE TOUR &amp; TRAVEL · EXPLORE MORE</div>
        </div>
      </section>

      <section className="service-ribbon"><span>YOUR JOURNEY, OUR PRIORITY</span><div><b>FLIGHTS</b><i /> <b>HOLIDAYS</b><i /> <b>VISAS</b><i /> <b>UMRAH</b></div><span className="ribbon-star">✳</span></section>

      <section className="services section" id="services">
        <div className="section-heading"><div><div className="eyebrow">TRAVEL, MADE MORE SIMPLE</div><h2>Where would you<br /><span>like to go?</span></h2></div><p>Whether you are travelling for business, a well-earned break or a meaningful pilgrimage, we&apos;re here to help you move forward.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span className={`service-icon ${service.tone}`}>{service.icon}</span><span className="service-number">{service.number}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href="/contact">Find out more <span>↗</span></a></article>)}</div>
      </section>

      <section className="about section" id="about">
        <div className="about-art"><div className="about-art-glow" /><div className="about-logo"><Image src="/nice-travel-logo.svg" alt="Nice Tour and Travel logo" width={300} height={100} /></div><span className="about-coordinate">TRAVEL · DISCOVER · CONNECT</span><span className="about-number">N° 01</span></div>
        <div className="about-copy"><div className="eyebrow">THE NICE TRAVEL DIFFERENCE</div><h2>Good journeys<br />start with <span>good people.</span></h2><p>Travel should feel exciting, not complicated. We bring thoughtful planning, practical guidance and personal support together, so you can focus on the moments ahead.</p><div className="benefit-list">{benefits.map(([title, text], i) => <div className="benefit" key={title}><span>0{i + 1}</span><div><b>{title}</b><p>{text}</p></div></div>)}</div></div>
      </section>

      <section className="contact section" id="contact"><div><div className="eyebrow">LET&apos;S PLAN WHAT&apos;S NEXT</div><h2>Your next journey<br />begins <span>right here.</span></h2><p>Share your travel plans with us and let&apos;s take the first step together.</p></div><Link className="button-light" href="/contact">Talk to Nice Travel <span>↗</span></Link><div className="contact-orbit" /></section>

      <footer><Link href="/" className="footer-logo"><Image src="/nice-travel-logo.svg" alt="Nice Tour and Travel" width={160} height={52} /></Link><span>Travel further. Feel closer.</span><span>© {new Date().getFullYear()} Nice Tour &amp; Travel. All rights reserved.</span></footer>
    </main>
  );
}
