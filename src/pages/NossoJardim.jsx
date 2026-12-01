
import { useState } from 'react'
import useProducts from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import './NossoJardim.css'

const sections = [
  { name: 'Plantas', id: 'plantas' },
  { name: 'Vasos', id: 'vasos' },
  { name: 'Jardinagem', id: 'jardinagem' },
  { name: 'Brotos e Mudas', id: 'brotos-e-mudas' },
]

const normalizeText = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const pluralize = (count, one, many) =>
  `${count} ${count === 1 ? one : many}`

function NossoJardim() {
  const [search, setSearch] = useState('')

  const { products, loading, error } = useProducts()

  const gardenProducts = products.filter(
    (product) => product.category === 'jardim'
  )

  const filteredProducts = gardenProducts.filter((product) =>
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
    <main className="garden-page">

      {/* HERO — NOSSO JARDIM */}
      <section className="garden-intro">
        <div className="garden-intro-content">
          <span className="garden-eyebrow">
            CULTIVE SEU CANTINHO
          </span>

          <h1>Nosso Jardim</h1>

          <p>
            Plantas, vasos e pequenos detalhes para trazer
            mais natureza e vida para o seu dia a dia.
          </p>
        </div>

        <div className="garden-intro-image">
          <img
            src="/images/jardim-fechado.jpg"
            alt="Folhagens verdes em um jardim"
          />
        </div>
      </section>

      {/* NAVEGAÇÃO POR CATEGORIAS */}
      <section className="garden-section">

        <div className="garden-navigation">
          <div className="garden-dock">

            <div className="garden-dock-heading">
              <h2>Explore as categorias</h2>
              <p>Encontre tudo para cultivar seu espaço verde.</p>
            </div>

            <nav
              className="garden-category-links"
              aria-label="Categorias de jardinagem"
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
                        : `#jardim-${section.id}`
                    }
                    aria-disabled={isUnavailable || undefined}
                    className="garden-category-link"
                    key={section.id}
                  >
                    <span className="garden-category-name">
                      {section.name}
                    </span>

                    <span className="garden-category-count">
                      {countLabel}
                    </span>
                  </a>
                )
              })}
            </nav>

          </div>
        </div>

        {/* BUSCA E RESUMO */}
        <div className="garden-toolbar">
          <div className="garden-toolbar-title">
            <h2>Produtos para o seu jardim</h2>

            <p className="garden-toolbar-count" aria-live="polite">
              {summary}
            </p>
          </div>

          <div className="garden-search">
            <span className="garden-search-icon" aria-hidden="true">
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

        {/* CATÁLOGO */}
        {loading ? (
          <p className="garden-message" role="status">
            Carregando produtos...
          </p>
        ) : error ? (
          <p className="garden-message" role="alert">
            {error}
          </p>
        ) : (
          visibleCatalog.map((section, index) => (
            <section
              className={`garden-category ${
                index % 2 === 1 ? 'garden-category--sage' : ''
              }`}
              id={`jardim-${section.id}`}
              key={section.id}
            >
              <div className="garden-category-header">
                <h3>{section.name}</h3>

                <span className="garden-category-total">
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
          <p className="garden-empty" role="status">
            {search.trim()
              ? `Não encontramos produtos para “${search.trim()}”. Que tal tentar outro termo?`
              : 'Ainda não há produtos disponíveis nesta seção.'}
          </p>
        )}

      </section>
    </main>
  )
}

export default NossoJardim
