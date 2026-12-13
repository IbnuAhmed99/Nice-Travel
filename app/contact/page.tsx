import Link from "next/link";

export default function ContactPage() {
  return <main className="simple-page"><Link href="/" className="brand"><span className="brand-mark">N</span><span> NICE <b>TRAVEL</b></span></Link><div className="simple-content"><div className="eyebrow">LET&apos;S TALK TRAVEL</div><h1>Every great journey<br /><em>starts somewhere.</em></h1><p>Contact details and enquiry channels will be added here when your business contact information is confirmed.</p><Link className="button-primary" href="/">Back to homepage <span>→</span></Link></div></main>;
}