'use client';

import { FormEvent, useState } from 'react';

type Category = 'residential' | 'commercial' | 'investment';
type PropertyExample = { id: number; category: Category; location: 'redhill' | 'all'; purpose: 'buy' | 'invest'; tag: string; locationLabel: string; title: string; description: string; image: string; alt: string };

const examples: PropertyExample[] = [
  { id: 1, category: 'residential', location: 'redhill', purpose: 'buy', tag: 'Residential', locationLabel: 'Redhill, Kiambu', title: 'Room for a new beginning', description: 'Explore residential opportunities and find a setting that feels like yours.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82', alt: 'Modern home with a landscaped entrance' },
  { id: 2, category: 'commercial', location: 'all', purpose: 'buy', tag: 'Commercial', locationLabel: 'Explore locations', title: 'Space for business to grow', description: 'Discover commercial property possibilities aligned with your next chapter.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82', alt: 'Contemporary commercial buildings' },
  { id: 3, category: 'investment', location: 'redhill', purpose: 'invest', tag: 'Investment', locationLabel: 'Redhill, Kiambu', title: 'See the opportunity ahead', description: 'Talk through property options with your goals and priorities in mind.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82', alt: 'Open green landscape under a wide sky' },
];

const categorySections = [
  { id: 'residential', number: '01', title: 'A place to call yours.', subtitle: 'Find a home that fits your life.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80' },
  { id: 'commercial', number: '02', title: 'Room to do more.', subtitle: 'Explore spaces for business.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80' },
  { id: 'investment', number: '03', title: 'Think beyond today.', subtitle: 'Consider property opportunities.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80' },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filters, setFilters] = useState({ category: 'all', location: 'all', purpose: 'all' });
  const [submitted, setSubmitted] = useState(false);
  const shown = examples.filter((item) =>
    (filters.category === 'all' || item.category === filters.category) &&
    (filters.location === 'all' || item.location === filters.location) &&
    (filters.purpose === 'all' || item.purpose === filters.purpose),
  );

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  }

  function resetSearch() {
    setFilters({ category: 'all', location: 'all', purpose: 'all' });
    setSubmitted(false);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Franic Villa Properties home"><img src="/franic-villa-logo.png" alt="Franic Villa Properties" /></a>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
          <nav className={`primary-nav${menuOpen ? ' open' : ''}`} id="primary-nav" aria-label="Main navigation">
            <a onClick={closeMenu} href="#top">Home</a><a onClick={closeMenu} href="#properties">Properties</a><a onClick={closeMenu} href="#residential">Residential</a><a onClick={closeMenu} href="#commercial">Commercial</a><a onClick={closeMenu} href="#investment">Investment</a><a onClick={closeMenu} href="#approach">About us</a><a onClick={closeMenu} href="#contact">Contact</a>
            <a onClick={closeMenu} className="nav-cta" href="#properties">Explore properties <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Contemporary home framed by a landscaped garden" /><div className="hero-shade" />
          <div className="hero-content"><p className="eyebrow light"><span /> FRANIC VILLA PROPERTIES</p><h1 id="hero-title">Find a property<br />that moves you <em>forward.</em></h1><p className="hero-copy">Discover residential, commercial and investment opportunities with thoughtful guidance at every step.</p><div className="hero-actions"><a className="button button-pink" href="#properties">Explore properties <span aria-hidden="true">↗</span></a><a className="button button-ghost" href="#contact">Speak to our team <span aria-hidden="true">→</span></a></div></div>
          <div className="hero-note"><span>PROPERTY, WITH PURPOSE</span><span>Kenya · Redhill, Kiambu</span></div>
        </section>
        <section className="search-section" aria-label="Find a property">
          <form className="search-panel" onSubmit={submitSearch}>
            <label className="search-field"><span>I’m looking for</span><select aria-label="Property category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}><option value="all">Any property type</option><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="investment">Investment</option></select></label>
            <label className="search-field"><span>Location</span><select aria-label="Property location" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })}><option value="all">Any location</option><option value="redhill">Redhill, Kiambu</option></select></label>
            <label className="search-field"><span>Purpose</span><select aria-label="Property purpose" value={filters.purpose} onChange={(e) => setFilters({ ...filters, purpose: e.target.value })}><option value="all">Any purpose</option><option value="buy">Buying</option><option value="invest">Investing</option></select></label>
            <button className="search-button" type="submit"><span aria-hidden="true">⌕</span> Find a property</button>
          </form>
          <p className="search-hint" aria-live="polite">{submitted ? `${shown.length} illustrative ${shown.length === 1 ? 'category' : 'categories'} match. Examples only, not confirmed listings.` : 'Choose what matters to you. We’ll help you explore what’s available.'}</p>
        </section>
        <section className="section properties-section" id="properties">
          <div className="section-top"><div><p className="eyebrow"><span /> A PLACE TO BEGIN</p><h2>Explore possibilities.</h2></div><p className="section-intro">A considered starting point for your next move. Availability and property details are confirmed directly with our team.</p></div>
          {shown.length ? <div className="property-grid">{shown.map((item) => <article className="property-card" key={item.id}><a className="property-image" href="#contact" aria-label={`Ask about ${item.category} opportunities`}><img src={item.image} alt={item.alt} loading="lazy" /><span className="card-tag">{item.tag}</span></a><div className="card-body"><div className="card-meta"><span>{item.locationLabel}</span><span>Illustrative</span></div><h3>{item.title}</h3><p>{item.description}</p><a className="text-link" href="#contact">Enquire with our team <span aria-hidden="true">↗</span></a></div></article>)}</div> : <div className="no-results"><p>No examples match those filters.</p><button type="button" className="text-link" onClick={resetSearch}>Clear filters <span aria-hidden="true">↗</span></button></div>}
          <p className="disclaimer">These cards are illustrative category examples, not confirmed listings. Contact us for current availability and verified property details.</p>
        </section>
        <section className="categories" aria-label="Property categories">{categorySections.map((item) => <a key={item.id} className={`category-card category-${item.id}`} id={item.id} href="#properties" style={{ backgroundImage: `url('${item.image}')` }}><span className="category-index">{item.number} / {item.id.toUpperCase()}</span><span className="category-bottom"><span><strong>{item.title}</strong><small>{item.subtitle}</small></span><span className="circle-arrow" aria-hidden="true">↗</span></span></a>)}</section>
        <section className="editorial section" id="approach"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=82" alt="Sunlit contemporary interior with natural materials" loading="lazy" /><span className="image-caption">A considered approach to finding your place.</span></div><div className="editorial-copy"><p className="eyebrow"><span /> THE FRANIC VILLA APPROACH</p><h2>Good decisions start with the right conversation.</h2><p>Property is personal. We help individuals, families, businesses and investors explore opportunities with clear communication and a focus on what matters to them.</p><p>From the first conversation to your next step, our aim is to make property discovery feel more informed, more considered and more human.</p><a className="text-link" href="#contact">Get to know us <span aria-hidden="true">↗</span></a></div></section>
        <section className="location-band"><div className="location-photo" role="img" aria-label="Green landscape and open countryside" /><div className="location-copy"><p className="eyebrow light"><span /> A PLACE TO DISCOVER</p><h2>Get to know<br /><em>Redhill, Kiambu.</em></h2><p>A familiar place to begin exploring the possibilities. Speak with our team about opportunities and locations that suit your plans.</p><a className="button button-light" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a><small>Location reference only; no specific development or property is implied.</small></div><div className="location-mark" aria-hidden="true">01</div></section>
        <section className="investment-callout" id="investment-feature"><div className="investment-number" aria-hidden="true">F/V</div><div><p className="eyebrow"><span /> FOR THE LONG VIEW</p><h2>More than a property.<br /><em>An opportunity.</em></h2></div><div className="investment-aside"><p>Every property journey has its own purpose. Let’s explore options with your priorities and plans in mind—without promises, pressure or one-size-fits-all answers.</p><a className="text-link" href="#contact">Explore investment opportunities <span aria-hidden="true">↗</span></a></div></section>
        <section className="contact-banner" id="contact"><div><p className="eyebrow light"><span /> WHEN YOU’RE READY</p><h2>Your next property opportunity<br />starts with a conversation.</h2><p>Tell us what you’re looking for. We’ll help you take the next step.</p></div><div className="contact-actions"><a className="button button-pink" href="tel:0728072090">Call 0728 072 090 <span aria-hidden="true">↗</span></a><a className="button button-ghost" href="https://www.instagram.com/franicvillaproperties/" target="_blank" rel="noopener noreferrer">Find us on Instagram <span aria-hidden="true">↗</span></a></div></section>
      </main>
      <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a href="#top"><img src="/franic-villa-logo.png" alt="Franic Villa Properties" /></a><p>Thoughtful guidance for your next property decision.</p></div><div className="footer-column"><h2>Explore</h2><a href="#properties">Properties</a><a href="#residential">Residential</a><a href="#commercial">Commercial</a><a href="#investment">Investment</a></div><div className="footer-column"><h2>Company</h2><a href="#approach">About us</a><a href="#contact">Contact</a><a href="https://www.instagram.com/franicvillaproperties/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div><div className="footer-column"><h2>Talk to us</h2><a href="tel:0728072090">0728 072 090</a><span>Redhill, Kiambu</span><span>Call or message to connect</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Franic Villa Properties</span><span>Property, with purpose.</span><span>Privacy and terms available on request.</span></div></footer>
    </>
  );
}
