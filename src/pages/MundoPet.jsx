import { useState } from 'react'
import useProducts from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import './MundoPet.css'


/* =========================================================
   CATEGORIAS
   ========================================================= */

const sections = [
  { name: 'Alimentação', id: 'alimentacao' },
  { name: 'Roupas e acessórios', id: 'roupas-acessorios' },
  { name: 'Brinquedos', id: 'brinquedos' },
  { name: 'Conforto e descanso', id: 'conforto-descanso' },
]


/* =========================================================
   ILUSTRAÇÕES DAS CATEGORIAS
   SVGs autorais com traços botânicos
   ========================================================= */

function CategoryIllustration({ type }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  /* Detalhes secundários: mais finos e suaves */
  const soft = {
    ...common,
    strokeWidth: 1.2,
    opacity: 0.6,
  }

  const illustrations = {
    alimentacao: (
      <>
        {/* Pote */}
        <path d="M8 26h32c0 8-6 14-16 14S8 34 8 26Z" {...common} />
        <path d="M7 26h34" {...common} />
        <path d="M18 43h12" {...common} />

        {/* Ração */}
        <circle cx="16" cy="22.2" r="2" {...common} />
        <circle cx="23.5" cy="20.2" r="2.2" {...common} />
        <circle cx="31" cy="22.2" r="2" {...common} />

        {/* Folhas no pote */}
        <path d="M24 37v-5" {...soft} />
        <path d="M24 33c-2.4 0-3.6-1.2-3.6-3.2 2.4 0 3.6 1.2 3.6 3.2Z" {...soft} />
        <path d="M24 33c2.4 0 3.6-1.2 3.6-3.2-2.4 0-3.6 1.2-3.6 3.2Z" {...soft} />

        {/* Ramo lateral */}
        <path d="M38 19c1-3 3-5 6-6" {...soft} />
        <path d="M41 15.5c.2-2-.5-3.4-2-4.5-.9 1.8-.7 3.4 2 4.5Z" {...soft} />
      </>
    ),

    'roupas-acessorios': (
      <>
        {/* Laços da gravatinha */}
        <path
          d="M23 23
             C19 19 12 17 9 20
             C6 23 9 31 13 32
             C17 33 21 29 23 26"
          {...common}
        />

        <path
          d="M25 23
             C29 19 36 17 39 20
             C42 23 39 31 35 32
             C31 33 27 29 25 26"
          {...common}
        />

        {/* Nó central */}
        <path
          d="M24 21
             C21 23 21 27 24 29
             C27 27 27 23 24 21Z"
          {...common}
        />

        {/* Detalhe inferior */}
        <path d="M13 32c3 1 6-1 10-5" {...soft} />
        <path d="M35 32c-3 1-6-1-10-5" {...soft} />

        {/* Pequeno detalhe botânico */}
        <path d="M24 18v-5" {...soft} />
        <path d="M24 16c-2.5 0-3.5-1.2-3.5-3 2.5 0 3.5 1.2 3.5 3Z" {...soft} />
        <path d="M24 16c2.5 0 3.5-1.2 3.5-3-2.5 0-3.5 1.2-3.5 3Z" {...soft} />
      </>
    ),

    brinquedos: (
      <>
        {/* Bola */}
        <circle cx="24" cy="27" r="13" {...common} />

        {/* Costuras */}
        <path d="M14.4 18.5c4.6 3.4 6 6.6 6 8.5s-1.4 5.1-6 8.5" {...common} />
        <path d="M33.6 18.5c-4.6 3.4-6 6.6-6 8.5s1.4 5.1 6 8.5" {...common} />

        {/* Brilho de movimento */}
        <path d="M9 9v6M6 12h6" {...soft} />
        <path d="M14 6v3M12.5 7.5h3" {...soft} />

        {/* Folha */}
        <path d="M38 7c0 4-2 6.5-5.5 8 0-4 2-6.5 5.5-8Z" {...soft} />
        <path d="M33.5 14.5L37 9.5" {...soft} />
      </>
    ),

    'conforto-descanso': (
      <>
        {/* Almofada esquerda */}
        <path d="M6 28.5a3.5 3.5 0 0 1 7 0V37a3.5 3.5 0 0 1-7 0v-8.5Z" {...common} />

        {/* Almofada direita */}
        <path d="M35 28.5a3.5 3.5 0 0 1 7 0V37a3.5 3.5 0 0 1-7 0v-8.5Z" {...common} />

        {/* Colchão */}
        <path d="M13 31c7 2 15 2 22 0M13 40.5h22" {...common} />

        {/* Pés */}
        <path d="M10 40.5v3M38 40.5v3" {...soft} />

        {/* Folha no colchão */}
        <path d="M24 38c-2.2-.2-3.2-1.3-3.2-3 2.2.2 3.2 1.3 3.2 3Z" {...soft} />

        {/* Zzz */}
        <path className="zzz zzz-1" d="M19 21h4l-4 4.5h4" {...common} />
        <path className="zzz zzz-2" d="M25 14h5.5L25 20.5h5.5" {...common} />
        <path className="zzz zzz-3" d="M33 5h7l-7 8.5h7" {...common} />
      </>
    ),
  }

  return (
    <svg
      className="catalog-category-illustration"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {illustrations[type]}
    </svg>
  )
}


/* =========================================================
   FUNÇÕES AUXILIARES
   ========================================================= */

const normalizeText = (text) =>
  String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const pluralize = (count, one, many) =>
  `${count} ${count === 1 ? one : many}`


/* =========================================================
   PÁGINA MUNDO PET
   ========================================================= */

function MundoPet() {
  const [search, setSearch] = useState('')

  const { products, loading, error } = useProducts()

  const petProducts = products.filter(
    (product) => product.category === 'pet'
  )

  const filteredProducts = petProducts.filter((product) =>
    normalizeText(product.name).includes(
      normalizeText(search.trim())
    )
  )

  const catalog = sections.map((section) => ({
    ...section,
    products: filteredProducts.filter(
      (product) => product.type === section.name
    ),
  }))

  const visibleCatalog = catalog.filter(
    (section) => section.products.length > 0
  )

  return (
    <main className="catalog-page">

      {/* HERO / INTRO */}

      <section className="catalog-intro">
        <div className="catalog-intro-content">

          <span className="catalog-eyebrow">
            Conforto, diversão e bem estar
          </span>

          <h1 className="catalog-intro-title">
            Aqui você encontra tudo para o <em>seu pet</em>
          </h1>

          <p className="catalog-intro-description">
            Tudo que você precisa para garantir o conforto e o cuidado
            de quem faz parte da família.
          </p>

        </div>
      </section>


      {/* NAVEGAÇÃO E CATÁLOGO */}

      <section className="catalog-section">

        {/* NAVEGAÇÃO DE CATEGORIAS */}

        <div className="catalog-navigation">

          <div className="category-dock">

            {/* Chamada editorial: título à esquerda, apoio à direita */}

            <div className="category-dock-heading">

              <h2>
                Um mundo de possibilidades para quem faz parte{' '}
                <em>da família.</em>
              </h2>

              <div className="category-dock-aside">

                <p>
                  Tudo para deixar a rotina do seu companheiro
                  ainda mais especial.
                </p>

                <span className="category-dock-caption">
                  Escolha uma categoria
                  <span aria-hidden="true">↓</span>
                </span>

              </div>

            </div>

            <nav
              className="catalog-category-links"
              aria-label="Categorias de produtos"
            >
              {catalog.map((section) => {
                const isUnavailable =
                  !loading &&
                  !error &&
                  section.products.length === 0

                return (
                  <a
                    href={
                      isUnavailable
                        ? undefined
                        : `#categoria-${section.id}`
                    }
                    aria-disabled={isUnavailable || undefined}
                    className="catalog-category-link"
                    key={section.id}
                  >

                    <CategoryIllustration
                      type={section.id}
                    />

                    <span className="catalog-category-name">
                      {section.name}
                    </span>

                  </a>
                )
              })}
            </nav>

          </div>

        </div>


        {/* BARRA DE BUSCA */}

        <div className="catalog-toolbar">

          <div className="catalog-toolbar-title">
            <h2>Produtos para o seu pet</h2>
          </div>

          <div className="catalog-search">

            <span
              className="catalog-search-icon"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />

                <path
                  d="M16 16L21 21"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <input
              type="search"
              placeholder="O que você está procurando?"
              aria-label="Buscar produto"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

          </div>

        </div>


        {/* EXIBIÇÃO DOS PRODUTOS */}

        {loading ? (

          <p className="catalog-message" role="status">
            Carregando produtos...
          </p>

        ) : error ? (

          <p className="catalog-message" role="alert">
            {error}
          </p>

        ) : (

          visibleCatalog.map((section, index) => (
            <section
              className={`catalog-category ${
                index % 2 === 1
                  ? 'catalog-category--sage'
                  : ''
              }`}
              id={`categoria-${section.id}`}
              key={section.id}
            >

              <div className="catalog-category-header">

                <h3>{section.name}</h3>

                <span className="catalog-category-total">
                  {pluralize(
                    section.products.length,
                    'produto',
                    'produtos'
                  )}
                </span>

              </div>

              <div className="product-grid">

                {section.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}

              </div>

            </section>
          ))

        )}


        {/* MENSAGEM DE BUSCA VAZIA */}

        {!loading &&
          !error &&
          filteredProducts.length === 0 && (

            <p className="catalog-empty" role="status">
              {search.trim()
                ? `Não encontramos produtos para “${search.trim()}”. Que tal tentar outro termo?`
                : 'Ainda não há produtos disponíveis nesta seção.'}
            </p>

          )}

      </section>

    </main>
  )
}

export default MundoPet