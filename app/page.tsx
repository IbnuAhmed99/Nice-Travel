import Link from "next/link";

const services = [
  { icon: "✈️", title: "Flight Booking", text: "Find convenient flights and get support throughout your journey." },
  { icon: "🕋", title: "Umrah Packages", text: "Plan your spiritual journey with trusted guidance and support." },
  { icon: "🌍", title: "Holiday Packages", text: "Explore destinations and experiences made for you." },
  { icon: "🛂", title: "Visa Assistance", text: "Get help understanding travel visa requirements and processes." },
];

const highlights = [
  ["Personal support", "Real assistance before, during and after your trip."],
  ["Travel made simple", "Bring your travel planning and services together."],
  ["Journeys that matter", "From business travel to meaningful Umrah journeys."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="brand"><span className="brand-mark">N</span><span> NICE <b>TRAVEL</b></span></Link>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a><a href="#about">Why Nice Travel</a><a href="#contact">Contact</a>
        </nav>
        <Link className="header-cta" href="/contact">Plan your trip <span>↗</span></Link>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR JOURNEY, OUR PRIORITY</div>
          <h1>See more.<br /><em>Experience</em> more.</h1>
          <p>Travel with confidence. From flights and holidays to visa assistance and Umrah, Nice Travel helps make every journey easier.</p>
          <div className="hero-actions"><a className="button-primary" href="#services">Explore our services <span>→</span></a><a className="text-link" href="#about">Discover Nice Travel</a></div>
          <div className="hero-note"><span className="note-icon">✦</span><span>Thoughtful travel support<br /><b>Every step of the way</b></span></div>
        </div>
        <div className="hero-art" aria-label="Travel destination illustration">
          <div className="sun" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="art-label label-top">GO BEYOND<br /><b>THE ORDINARY</b></div>
          <div className="landscape">
            <div className="mountain mountain-back" /><div className="mountain mountain-front" />
            <div className="water" />
          </div>
          <div className="plane">✈</div>
          <div className="art-stamp"><span>✦</span><b>YOUR NEXT<br />CHAPTER</b><small>STARTS HERE</small></div>
          <div className="art-caption">NEW PLACES. NEW PERSPECTIVES.</div>
        </div>
      </section>

      <section className="trust-strip"><span>MADE FOR THE WAY YOU TRAVEL</span><b>FLIGHTS</b><i /> <b>HOLIDAYS</b><i /> <b>VISAS</b><i /> <b>UMRAH</b></section>

      <section className="services section" id="services">
        <div className="section-heading"><div><div className="eyebrow">HOW WE CAN HELP</div><h2>One partner.<br /><em>Many possibilities.</em></h2></div><p>Wherever life takes you, find the travel support you need to get there.</p></div>
        <div className="service-grid">{services.map((service, i) => <article className="service-card" key={service.title}><div className="service-top"><span className="service-icon">{service.icon}</span><span className="service-number">0{i + 1}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" aria-label={`Ask about ${service.title}`}>Explore service <span>↗</span></a></article>)}</div>
      </section>

      <section className="about section" id="about"><div className="about-visual"><div className="about-circle">N<span>✦</span></div><div className="about-tag">TRAVEL WITH PURPOSE</div></div><div className="about-copy"><div className="eyebrow">THE NICE TRAVEL DIFFERENCE</div><h2>Good journeys<br />begin with <em>good people.</em></h2><p>Travel should feel exciting, not complicated. Nice Travel brings helpful guidance, thoughtful planning and dependable support together, so you can focus on what matters most.</p><div className="highlight-list">{highlights.map(([title, text]) => <div className="highlight" key={title}><span>✓</span><div><b>{title}</b><p>{text}</p></div></div>)}</div></div></section>

      <section className="contact section" id="contact"><div><div className="eyebrow">LET'S GET YOU GOING</div><h2>Your next journey<br /><em>starts with a hello.</em></h2><p>Tell us where you want to go. We'll help you explore the next steps.</p></div><a className="button-light" href="mailto:hello@nicetravel.example">Contact Nice Travel <span>↗</span></a></section>

      <footer><Link href="/" className="brand footer-brand"><span className="brand-mark">N</span><span> NICE <b>TRAVEL</b></span></Link><span>Travel further. Feel closer.</span><span>© {new Date().getFullYear()} Nice Travel. All rights reserved.</span></footer>
    </main>
  );
}