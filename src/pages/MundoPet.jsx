
import { useState } from 'react'
import useProducts from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import './MundoPet.css'

const sections = [
  { name: 'Alimentação', id: 'alimentacao' },
  { name: 'Roupas e acessórios', id: 'roupas-acessorios' },
  { name: 'Brinquedos', id: 'brinquedos' },
  { name: 'Conforto e descanso', id: 'conforto-descanso' },
]

const normalizeText = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const pluralize = (count, one, many) =>
  `${count} ${count === 1 ? one : many}`

function MundoPet() {
  const [search, setSearch] = useState('')

  const { products, loading, error } = useProducts()

  const petProducts = products.filter(
    (product) => product.category === 'pet'
  )

  const filteredProducts = petProducts.filter((product) =>
    normalizeText(product.name).includes(normalizeText(search.trim()))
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

  const visibleSections = visibleCatalog.length

  let summary = ''

  if (!loading && !error) {
    summary = search.trim()
      ? pluralize(filteredProducts.length, 'resultado', 'resultados')
      : `${pluralize(filteredProducts.length, 'produto', 'produtos')} em ${pluralize(visibleSections, 'categoria', 'categorias')}`
  }

  return (
    <main className="catalog-page">
      <section className="catalog-intro">
        <div className="catalog-intro-content">
          <span className="catalog-eyebrow">
            PARA CADA MOMENTO
          </span>

          <h1>Mundo Pet</h1>

          <p>
            Tudo para acompanhar a rotina, o conforto e a diversão
            de quem faz parte da família.
          </p>
        </div>
      </section>

      <section className="catalog-section">
        <div className="catalog-navigation">
          <div className="category-dock">
            <div className="category-dock-heading">
              <h2>Explore as categorias</h2>
              <p>Escolha uma categoria e descubra as opções.</p>
            </div>

            <nav
              className="catalog-category-links"
              aria-label="Categorias de produtos"
            >
              {catalog.map((section) => {
                const isUnavailable =
                  !loading && !error && section.products.length === 0

                const countLabel =
                  loading || error
                    ? ''
                    : pluralize(
                        section.products.length,
                        'produto',
                        'produtos'
                      )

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
                    <span className="catalog-category-name">
                      {section.name}
                    </span>

                    <span className="catalog-category-count">
                      {countLabel}
                    </span>
                  </a>
                )
              })}
            </nav>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-toolbar-title">
            <h2>Produtos para o seu pet</h2>

            <p className="catalog-toolbar-count" aria-live="polite">
              {summary}
            </p>
          </div>

          <div className="catalog-search">
            <span className="catalog-search-icon" aria-hidden="true">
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
                index % 2 === 1 ? 'catalog-category--sage' : ''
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

        {!loading && !error && filteredProducts.length === 0 && (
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
