import Image from "next/image";
import Link from "next/link";

const modules = [
  ["Bookings", "Manage customer reservations", "✈"],
  ["Customers", "Customer records and enquiries", "♙"],
  ["Travel packages", "Create and manage offers", "▧"],
  ["Visa & Umrah", "Track applications and journeys", "☾"],
  ["Finance", "Payments, invoices and reports", "◈"],
  ["Team & partners", "Employees, partners and access", "♧"],
];

export default function AdminPage() {
  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="brand-logo" aria-label="Nice Travel home"><Image src="/nice-travel-logo.svg" alt="Nice Tour and Travel" width={185} height={60} /></Link>
      <div className="admin-label">WORKSPACE</div>
      <a className="side-link active" href="#overview"><span>⌂</span> Overview</a>
      <a className="side-link" href="#modules"><span>▦</span> Business modules</a>
      <a className="side-link" href="#setup"><span>⚙</span> Setup checklist</a>
      <div className="sidebar-bottom"><span className="status-dot" /> Workspace foundation<br /><small>Initial setup preview</small></div>
    </aside>
    <section className="admin-main">
      <header className="admin-top"><span>Nice Travel <b> / </b> Workspace overview</span><Link href="/">View public website ↗</Link></header>
      <div className="admin-content" id="overview">
        <div className="eyebrow">NICE TRAVEL WORKSPACE</div>
        <h1>Welcome back. <em>Let&apos;s get moving.</em></h1>
        <p className="admin-intro">Your travel business, organised in one place. This preview shows the planned workspace structure.</p>
        <div className="setup-banner" id="setup"><span className="banner-icon">✦</span><div><b>Your workspace is taking shape</b><p>Connect the production database and configure secure team access to activate live business operations.</p></div><span className="setup-pill">FOUNDATION PREVIEW</span></div>
        <div className="admin-section-head" id="modules"><div><div className="eyebrow">BUSINESS OPERATIONS</div><h2>Everything in one workspace</h2></div><span>6 core areas planned</span></div>
        <div className="module-grid">{modules.map(([title, desc, icon]) => <article className="module-card" key={title}><span className="module-icon">{icon}</span><h3>{title}</h3><p>{desc}</p><span className="module-state">Planned module · Not yet active</span></article>)}</div>
      </div>
    </section>
  </main>;
}
