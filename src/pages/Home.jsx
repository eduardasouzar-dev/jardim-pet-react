
import { Link } from 'react-router-dom'
import './Home.css'

function ArrowIcon() {
  return (
    <svg
      className="home-arrow"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Home() {
  return (
    <main className="home">

      {/* 01 — HERO */}
      <section className="hero">
        <div className="hero-visual">
          <div className="hero-photo hero-photo-pet">
            <img
              className="hero-image"
              src="/images/jardim-pet-hero-direita-v2.jpg"
              alt="Cachorro caramelo em um ambiente acolhedor cercado por plantas"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>

        <div className="hero-content">
          <span className="hero-eyebrow">
            Afeto &amp; natureza
          </span>

          <h1>
            Dois mundos que<br />
            combinam <em className="hero-title-highlight">com você.</em>
          </h1>

          <p className="hero-description">
            Um lugar para cuidar de quem faz parte da sua vida
            e trazer mais verde, aconchego e beleza para o seu dia a dia.
          </p>

          <div className="hero-actions">
            <Link to="/mundo-pet" className="hero-button">
              Explore o Mundo Pet <ArrowIcon />
            </Link>

            <Link to="/nosso-jardim" className="hero-secondary-link">
              Conheça nosso Jardim <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>


      {/* 02 — MUNDO PET */}
      <section
        className="home-feature home-feature--pets"
        aria-labelledby="home-pets-title"
      >
        <div className="home-feature-inner">

          <div className="home-feature-content">
            <span className="home-feature-label">
              Para quem faz parte da família
            </span>

            <h2 id="home-pets-title">
              O cuidado está<br />
              <em>nos detalhes.</em>
            </h2>

            <p>
              Uma seleção de produtos que reúne conforto,
              bem-estar e diversão para acompanhar cada
              momento da vida do seu pet.
            </p>

            <Link to="/mundo-pet" className="home-feature-link">
              Explore o Mundo Pet <ArrowIcon />
            </Link>
          </div>

          <div className="home-pets-media">

            <div className="home-pets-photo home-pets-photo--cat">
              <img
                src="/images/gato-laranja-acolhedor-v3.jpg"
                alt="Gatinho laranja"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="home-pets-photo home-pets-photo--dog">
              <img
                src="/images/cachorro-marrom-e-branco.jpg"
                alt="Cachorro marrom e branco"
                loading="lazy"
                decoding="async"
              />
            </div>

          </div>
        </div>
      </section>


      {/* 03 — NOSSO JARDIM */}
      <section
        className="home-feature home-feature--garden"
        aria-labelledby="home-garden-title"
      >
        <div className="home-feature-inner">

          <div className="home-feature-content">
            <span className="home-feature-label">
              A natureza mais perto de você
            </span>

            <h2 id="home-garden-title">
              Uma casa com<br />
              mais <em>vida.</em>
            </h2>

            <p>
              Entre folhas, texturas e diferentes tons de verde,
              descubra novas formas de trazer a natureza para
              dentro de casa e tornar seus espaços mais acolhedores.
            </p>

            <Link to="/nosso-jardim" className="home-feature-link">
              Conheça nosso Jardim <ArrowIcon />
            </Link>
          </div>

          <div className="home-garden-media">

            <div className="home-garden-photo home-garden-photo--main">
              <img
                src="/images/home-jardim-2.jpg"
                alt="Planta em um ambiente residencial iluminado"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="home-garden-photo home-garden-photo--detail">
              <img
                src="/images/hero-2.jpg"
                alt="Folhagem de Monstera em destaque"
                loading="lazy"
                decoding="async"
              />
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}

export default Home
