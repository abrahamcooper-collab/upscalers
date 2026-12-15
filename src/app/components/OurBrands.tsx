/* "Our Specialized Brands": Upscalers USA's industry brands (owner, 2026-12-16).
   MoversScale brand colours: "Movers" white, "Scale" lime #a3e635. */
const BRANDS = [
  {
    name: "MoversScale",
    tagline: "Exclusively for Moving Companies",
    desc: "Helping moving companies grow through Google advertising, high-converting websites and customer acquisition strategies.",
    href: "https://moversscale.com",
  },
];

export default function OurBrands() {
  return (
    <section className="brands" id="our-brands" aria-labelledby="brands-title">
      <div className="brands__panel">
        <p className="brands__eyebrow">The Upscalers Ecosystem</p>
        <h2 id="brands-title" className="brands__title">Our Specialized Brands</h2>
        <p className="brands__sub">Dedicated brands. Industry-specific expertise. One powerful ecosystem.</p>
        <div className="brands__grid">
          {BRANDS.map((b) => (
            <article key={b.name} className="brands__card">
              <h3 className="brands__name">
                <span style={{ color: "#ffffff" }}>{b.name.slice(0, 6)}</span>
                <span style={{ color: "#a3e635" }}>{b.name.slice(6)}</span>
              </h3>
              <p className="brands__tagline">{b.tagline}</p>
              <p className="brands__desc">{b.desc}</p>
              <p className="brands__powered">Powered by Upscalers USA</p>
              <a href={b.href} target="_blank" rel="noopener" className="brands__btn">
                Explore {b.name} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
