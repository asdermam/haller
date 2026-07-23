const services = [
  {
    number: "01",
    title: "Könyvelés",
    text: "Átlátható, következetes könyvvezetés, hogy a vállalkozás pénzügyi képe mindig érthető maradjon.",
  },
  {
    number: "02",
    title: "Bérszámfejtés",
    text: "A munkavállalói adminisztráció és a kapcsolódó kötelezettségek gondos, határidőre történő kezelése.",
  },
  {
    number: "03",
    title: "Adózási ügyintézés",
    text: "Bevallások, határidők és hatósági ügyek rendezett koordinációja — világos válaszokkal.",
  },
  {
    number: "04",
    title: "Gazdálkodási tanácsadás",
    text: "Döntéstámogató szakmai nézőpont, amely a számokon túl a vállalkozás működését is figyelembe veszi.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Dr. Haller kezdőlap">
          <span className="brand-mark">DH</span>
          <span className="brand-copy">
            <strong>DR. HALLER</strong>
            <small>Könyvelő és Gazdálkodási Tanácsadó Kft.</small>
          </span>
        </a>
        <nav aria-label="Fő navigáció">
          <a href="#szolgaltatasok">Szolgáltatások</a>
          <a href="#rolunk">Rólunk</a>
          <a href="#kapcsolat">Kapcsolat</a>
        </nav>
        <a className="header-cta" href="tel:+3672333056">Beszéljünk <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Könyvelés és gazdálkodási tanácsadás · Pécs</p>
          <h1>A számok mögött ott van <em>a vállalkozása.</em></h1>
          <p className="hero-lead">
            Több mint három évtized szakmai tapasztalatával segítünk rendet,
            átláthatóságot és biztosabb döntési alapot teremteni.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="tel:+3672333056">Időpontot egyeztetek <span>→</span></a>
            <a className="text-link" href="#szolgaltatasok">Szolgáltatások <span>↓</span></a>
          </div>
        </div>
        <div className="hero-panel" aria-label="1990 óta Pécsen">
          <div className="ledger-lines" />
          <p>Alapítva</p>
          <strong>1990</strong>
          <span className="since-line" />
          <small>Pécs szívében,<br />vállalkozások mellett.</small>
          <div className="seal">35<sup>+</sup><span>év</span></div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Legfontosabb értékeink">
        <div><strong>35+ év</strong><span>szakmai múlt</span></div>
        <div><strong>Pécs</strong><span>helyi jelenlét</span></div>
        <div><strong>Személyes</strong><span>figyelem és felelősség</span></div>
        <div><strong>Érthető</strong><span>válaszok a számok mögött</span></div>
      </section>

      <section className="services section" id="szolgaltatasok">
        <div className="section-heading">
          <p className="eyebrow"><span /> Amiben számíthat ránk</p>
          <h2>Rendezett háttér.<br /><em>Nyugodtabb működés.</em></h2>
        </div>
        <p className="section-intro">
          A napi adminisztrációtól a fontosabb gazdasági döntésekig olyan
          szakmai hátteret adunk, amelyre hosszú távon lehet építeni.
        </p>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#kapcsolat" aria-label={`${service.title} – kapcsolatfelvétel`}>Érdekel <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="rolunk">
        <div className="about-visual">
          <div className="monogram">D<span>H</span></div>
          <p>PÉCS · 1990</p>
        </div>
        <div className="about-copy">
          <p className="eyebrow light"><span /> Dr. Haller Kft.</p>
          <h2>A bizalom nem tétel a főkönyvben. <em>Mégis ez a legfontosabb.</em></h2>
          <p>
            Irodánk 1990 óta működik Pécsen. Meggyőződésünk, hogy a jó
            könyvelő nemcsak rögzíti a múltat: érthetővé teszi a jelent, és
            segít felkészülni arra, ami következik.
          </p>
          <div className="principles">
            <div><span>01</span><strong>Pontosság</strong><p>A részletekben nincs „majdnem”.</p></div>
            <div><span>02</span><strong>Folytonosság</strong><p>Stabil szakmai háttér, hosszú távra.</p></div>
            <div><span>03</span><strong>Érthetőség</strong><p>Közös nyelv, felesleges bonyolítás nélkül.</p></div>
          </div>
        </div>
      </section>

      <section className="process section">
        <div className="section-heading compact">
          <p className="eyebrow"><span /> Hogyan indulunk el?</p>
          <h2>Először <em>megértjük.</em><br />Aztán rendszerezzük.</h2>
        </div>
        <ol className="process-list">
          <li><span>1</span><div><strong>Rövid egyeztetés</strong><p>Megismerjük a vállalkozást és az aktuális helyzetet.</p></div></li>
          <li><span>2</span><div><strong>Átlátható javaslat</strong><p>Összefoglaljuk a feladatokat és a következő lépéseket.</p></div></li>
          <li><span>3</span><div><strong>Rendezett együttműködés</strong><p>Kiszámítható kommunikációval visszük tovább a napi ügyeket.</p></div></li>
        </ol>
      </section>

      <section className="contact section" id="kapcsolat">
        <div className="contact-copy">
          <p className="eyebrow light"><span /> Kapcsolat</p>
          <h2>Beszéljünk az Ön vállalkozásáról.</h2>
          <p>Egy rövid egyeztetésből kiderül, hogyan tudunk segíteni.</p>
          <a className="button button-light" href="mailto:haller@haller.hu">Írjon nekünk <span>→</span></a>
        </div>
        <address>
          <div><small>Telefon</small><a href="tel:+3672333056">+36 72 333 056</a></div>
          <div><small>E-mail</small><a href="mailto:haller@haller.hu">haller@haller.hu</a></div>
          <div><small>Iroda</small><a href="https://www.google.com/maps/search/?api=1&query=7621+P%C3%A9cs+Munk%C3%A1csy+Mih%C3%A1ly+utca+9" target="_blank" rel="noreferrer">7621 Pécs, Munkácsy Mihály utca 9. ↗</a></div>
        </address>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">DH</span>
          <span className="brand-copy"><strong>DR. HALLER</strong><small>Könyvelő és Gazdálkodási Tanácsadó Kft.</small></span>
        </a>
        <div className="company-data">
          <span>Adószám: 10338454-1-02</span>
          <span>Cégjegyzékszám: 02-09-000079</span>
        </div>
        <p>© {new Date().getFullYear()} Dr. Haller Kft.</p>
      </footer>
    </main>
  );
}
