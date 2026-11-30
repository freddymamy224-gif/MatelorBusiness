import ProductCatalog from "../components/organisms/product-catalog.jsx";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a aria-label="Matelor, accueil" className="wordmark" href="#">
          mate<span>lor</span>
          <span className="wordmark-dot" aria-hidden="true">
            .
          </span>
        </a>
        <nav aria-label="Navigation principale" className="main-nav">
          <a className="nav-link nav-link-active" href="#collection">
            La collection
          </a>
          <a className="nav-link" href="#histoire">
            Notre histoire
          </a>
        </nav>
        <a className="header-link" href="mailto:bonjour@matelor.fr">
          Parlons de votre projet <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section aria-labelledby="hero-title" className="hero" id="histoire">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Parfums de caractère, créés avec soin.
          </p>
          <h1 id="hero-title">
            L&apos;art du
            <br />
            parfum <span>singulier.</span>
          </h1>
          <p className="hero-description">
            Des fragrances singulières, pensées pour révéler votre sillage et
            vous accompagner chaque jour.
          </p>
          <a className="text-link" href="#collection">
            Explorer la collection <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div aria-label="Flacon de parfum dans une lumière douce" className="hero-image">
          <div className="hero-image-note">
            <span className="note-line" />
            <span>Une signature, un sillage.</span>
          </div>
          <span aria-hidden="true" className="hero-index">
            01 — 04
          </span>
        </div>
        <div aria-hidden="true" className="hero-side-label">
          EAUX DE PARFUM
        </div>
      </section>

      <ProductCatalog />

      <footer className="site-footer">
        <a aria-label="Matelor, accueil" className="wordmark footer-wordmark" href="#">
          mate<span>lor</span>
          <span className="wordmark-dot" aria-hidden="true">
            .
          </span>
        </a>
        <p>Des sillages à votre image.</p>
        <a href="mailto:bonjour@matelor.fr">bonjour@matelor.fr</a>
      </footer>
    </main>
  );
}
