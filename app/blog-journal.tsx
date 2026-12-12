import Image from "next/image";
import Link from "next/link";
import SectionLabel from "./section-label";
import JournalChapters from "./journal-chapters";

export default function BlogJournal() {
  return <>
    <section className="journal-lead" aria-labelledby="journal-lead-title"><div className="container">
      <div className="journal-lead-composition"><div className="journal-lead-art"><Image src="/images/20260417_141828.webp" alt="Lexus RX outside the Signet Motors showroom" fill priority quality={85} sizes="(max-width: 760px) 100vw, 76vw" /><span className="journal-image-credit">LEXUS RX <span /> SIGNET MOTORS</span></div>
        <div className="journal-lead-type"><SectionLabel lead="The Buying">Guide</SectionLabel><h2 id="journal-lead-title">Used Car<br /><em>Buying Guide</em>{" "}<span className="journal-title-nz">NZ<span aria-hidden="true">.</span></span></h2><p>Research makes and models, set a budget and ask the right questions before choosing your next car.</p></div>
        <Link className="journal-read-seal" href="/blog/used-car-buying-guide"><span>READ THE</span><strong>Buying<br /><em>Guide</em></strong><span>NEW ZEALAND</span></Link>
        <span className="journal-side-caption" aria-hidden="true">THE SIGNET MOTORS JOURNAL</span>
      </div>
      <nav className="journal-cover-navigation" aria-label="Buying guide quick links"><span className="journal-cover-navigation-label">IN THIS<br /><em>Edition</em></span>{[{id:"research",name:"Research makes and models"},{id:"budget",name:"Set a budget"},{id:"questions",name:"Ask the right questions"}].map(({id,name},index)=><Link key={id} href={`/blog/used-car-buying-guide#${id}`}><span>0{index+1}</span><span>{name}</span></Link>)}</nav>
    </div></section>
    <JournalChapters />
    <section className="journal-showroom"><div className="container"><div className="journal-showroom-copy"><SectionLabel lead="Signet">Motors</SectionLabel><h2>Buy used cars<br /><em>online in NZ.</em></h2><Link href="/showroom" className="button button-orange">Browse our stock</Link></div><div className="journal-showroom-photo"><Image src="/images/editorial/about.webp" alt="Japanese imports lined up at the Signet Motors showroom" fill sizes="(max-width: 760px) 100vw, 60vw" /><span>Glen Eden, Auckland</span></div></div></section>
  </>;
}
