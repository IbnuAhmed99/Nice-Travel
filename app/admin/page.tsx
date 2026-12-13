import Link from "next/link";

const modules = [
  ["Bookings", "Manage customer reservations", "✈"],
  ["Customers", "Customer records and enquiries", "♙"],
  ["Travel packages", "Create and manage offers", "▧"],
  ["Visa & Umrah", "Track applications and journeys", "☾"],
  ["Finance", "Payments, invoices and reports", "◈"],
  ["Team", "Employees, partners and access", "♧"],
];

export default function AdminPage() {
  return <main className="admin-shell">
    <aside className="admin-sidebar"><Link href="/" className="brand"><span className="brand-mark">N</span><span> NICE <b>TRAVEL</b></span></Link><div className="admin-label">WORKSPACE</div><a className="side-link active" href="#overview">▦ &nbsp; Overview</a><a className="side-link" href="#modules">▤ &nbsp; Business modules</a><div className="sidebar-bottom"><span className="status-dot" /> Setup workspace<br /><small>Foundation preview</small></div></aside>
    <section className="admin-main"><header className="admin-top"><span>Workspace / Overview</span><Link href="/">View public website ↗</Link></header><div className="admin-content" id="overview"><div className="eyebrow">NICE TRAVEL WORKSPACE</div><h1>Good day. <em>Let's get moving.</em></h1><p className="admin-intro">Your business operations will come together here. This is the initial dashboard foundation.</p><div className="setup-banner"><span className="banner-icon">✦</span><div><b>Your workspace foundation is ready to grow</b><p>Connect the database and configure secure team access to activate live business data.</p></div><span className="setup-pill">INITIAL SETUP</span></div><div className="admin-section-head" id="modules"><div><div className="eyebrow">OPERATIONS</div><h2>Business modules</h2></div><span>6 planned areas</span></div><div className="module-grid">{modules.map(([title, desc, icon]) => <article className="module-card" key={title}><span className="module-icon">{icon}</span><h3>{title}</h3><p>{desc}</p><span className="module-state">Coming in next build</span></article>)}</div></div></section>
  </main>;
}