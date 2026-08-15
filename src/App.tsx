import { useState } from 'react'
import type { FormEvent } from 'react'

const services = [
  ['[Palvelu 1]', '[Palvelun kuvaus tähän]'],
  ['[Palvelu 2]', '[Palvelun kuvaus tähän]'],
  ['[Palvelu 3]', '[Palvelun kuvaus tähän]'],
]

const strengths = ['[Yrityksen vahvuus tähän]', '[Yrityksen vahvuus tähän]', '[Yrityksen vahvuus tähän]']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true) }

  return (
    <div className="page">
      <a className="skip-link" href="#content">Siirry sisältöön</a>
      <header className="header">
        <a className="logo" href="#alku" aria-label="Accion Oy, etusivu"><span className="logo-symbol" aria-hidden="true">A</span>Accion Oy</a>
        <button className="menu-toggle" type="button" aria-controls="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Sulje' : 'Valikko'}</button>
        <nav id="menu" className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Päävalikko">
          <a href="#palvelut" onClick={closeMenu}>Palvelut</a><a href="#meista" onClick={closeMenu}>Meistä</a><a href="#yhteistyo" onClick={closeMenu}>Yhteistyö</a>
          <a className="nav-cta" href="#yhteystiedot" onClick={closeMenu}>Ota yhteyttä <span>↗</span></a>
        </nav>
      </header>

      <main id="content">
        <section className="hero" id="alku">
          <div className="hero-background"><img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=85" alt="Tyyni järvimaisema suomalaisessa luonnossa" /></div>
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <p className="kicker">Tilitoimisto · Nenonpelto</p>
            <h1>Talouden asiat<br /><i>selkeään järjestykseen.</i></h1>
            <p className="hero-text">[Yrityksen lyhyt esittely tähän]</p>
            <a className="primary-button" href="#yhteystiedot">Ota yhteyttä <span>→</span></a>
          </div>
          <a className="scroll-hint" href="#palvelut">Tutustu <span>↓</span></a>
        </section>

        <section className="statement"><p>Hyvin hoidettu talous antaa tilaa keskittyä omaan tekemiseen.</p><a className="statement-cta" href="#miksi-accion">Lisää taloudenhoidosta <span>→</span></a></section>

        <section className="services section" id="palvelut">
          <div className="section-label"><span>01</span><p>Palvelut</p></div>
          <div className="section-heading"><h2>Tilitoimiston palvelut<br /><i>teidän tarpeisiinne.</i></h2><p>[Palveluvalikoiman lyhyt esittely tähän]</p></div>
          <div className="service-grid">
            {services.map(([name, description], index) => <article key={name} className="service-card"><span>0{index + 1}</span><h3>{name}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="strength-section" id="miksi-accion">
          <div className="strength-image"><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" alt="Työpöytä ja kannettava tietokone työn äärellä" loading="lazy" /></div>
          <div className="strength-copy">
            <div className="section-label light"><span>02</span><p>Miksi Accion Oy</p></div>
            <h2>[Yrityksen vahvuudet<br /><i>tähän]</i></h2>
            <div className="strength-list">{strengths.map((strength, index) => <div key={`${strength}-${index}`}><span>0{index + 1}</span><p>{strength}</p></div>)}</div>
          </div>
        </section>

        <section className="about section" id="meista">
          <div className="about-copy"><div className="section-label"><span>03</span><p>Meistä</p></div><h2>Ihmisläheistä<br /><i>talouden hoitoa.</i></h2><p>[Yrityksen esittely tähän]</p><div className="person-name"><b>[Yrittäjän nimi]</b><span>[Yrittäjän rooli]</span></div></div>
          <div className="portrait-placeholder" role="img" aria-label="Yrittäjän kuva tähän"><div className="portrait-circle" aria-hidden="true"><span /><i /></div><p>[Yrittäjän kuva tähän]</p></div>
        </section>

        <section className="steps section" id="yhteistyo">
          <div className="section-label"><span>04</span><p>Näin yhteistyö alkaa</p></div>
          <div className="steps-layout"><h2>Yhdestä viestistä<br /><i>eteenpäin.</i></h2><ol><li><span>01</span><div><h3>Yhteydenotto</h3><p>Ota yhteyttä silloin, kun sinulle sopii.</p></div></li><li><span>02</span><div><h3>Tarpeen kartoitus</h3><p>[Tarkempi kuvaus yhteistyön aloituksesta tähän]</p></div></li><li><span>03</span><div><h3>Yhteistyön aloitus</h3><p>[Kuvaus seuraavista askelista tähän]</p></div></li></ol></div>
        </section>

        <section className="contact" id="yhteystiedot">
          <div className="contact-info"><p className="kicker">Yhteystiedot</p><h2>Ota yhteyttä<br /><i>Accion Oylle.</i></h2><p>[Yhteydenottoa ohjaava lyhyt teksti tähän]</p><address><span>Vemmellahdentie 4<br />76940 Nenonpelto</span><a href="tel:+358401520306">040 152 0306</a><a href="mailto:ej.aho@hotmail.fi">ej.aho@hotmail.fi</a></address></div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-title"><h3>Jätä yhteydenottopyyntö</h3><p>Yhteydenottolomake on tämän luonnoksen demo.</p></div>
            <div className="form-fields"><label>Nimi <em>*</em><input required name="name" autoComplete="name" /></label><label>Sähköposti <em>*</em><input required name="email" type="email" autoComplete="email" /></label><label>Puhelinnumero<input name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label><label>Yritys<input name="company" autoComplete="organization" /></label><label className="wide">Viesti <em>*</em><textarea required name="message" rows={4} /></label></div>
            <button className="primary-button" type="submit">Lähetä yhteydenotto <span>→</span></button>{submitted && <p className="form-status" role="status">Kiitos — tämä on esittelylomake. Viestiä ei lähetetty.</p>}
          </form>
        </section>
      </main>

      <footer><div className="footer-top"><a className="logo" href="#alku"><span className="logo-symbol" aria-hidden="true">A</span>Accion Oy</a><p>Vemmellahdentie 4<br />76940 Nenonpelto</p><div><a href="tel:+358401520306">040 152 0306</a><a href="mailto:ej.aho@hotmail.fi">ej.aho@hotmail.fi</a></div></div><p className="disclaimer">Tämä on itsenäisesti laadittu verkkosivuluonnos, eikä se ole yrityksen virallinen verkkosivusto.</p></footer>
    </div>
  )
}

export default App
