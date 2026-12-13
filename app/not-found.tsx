import Link from "next/link";

export default function NotFound() {
  return <main className="simple-page"><Link href="/" className="brand"><span className="brand-mark">N</span><span> NICE <b>TRAVEL</b></span></Link><div className="simple-content"><div className="eyebrow">404 · PAGE NOT FOUND</div><h1>Looks like this<br /><em>journey detoured.</em></h1><p>The page you&apos;re looking for isn&apos;t here.</p><Link className="button-primary" href="/">Return home <span>→</span></Link></div></main>;
}