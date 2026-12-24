import { useMemo, useState } from 'react'
import { ArrowLeft, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import restaurants from '../data/restaurantData.js'
import './Menu.css'

function Menu() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const requestedRestaurant = searchParams.get('restaurant')
  const selectedRestaurant = restaurants.find(
    ({ name }) => name.toLowerCase() === requestedRestaurant?.toLowerCase(),
  )
  const categories = ['All', ...new Set(restaurants.map(({ cuisine }) => cuisine))]

  const visibleRestaurants = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    const source = selectedRestaurant ? [selectedRestaurant] : restaurants

    return source.filter((restaurant) => {
      const matchesCategory = category === 'All' || restaurant.cuisine === category
      const menuText = restaurant.menuSections
        .flatMap(({ category: menuCategory, items }) => [menuCategory, ...items])
        .join(' ')
      const matchesSearch =
        !searchTerm ||
        `${restaurant.name} ${restaurant.cuisine} ${menuText}`
          .toLowerCase()
          .includes(searchTerm)

      return matchesCategory && matchesSearch
    })
  }, [category, query, selectedRestaurant])

  const featuredRestaurants = restaurants.slice(0, 3)

  return (
    <section className="menus-page">
      <header className="menus-header">
        <div className="menus-header__copy">
          <p className="menus-eyebrow">
            {selectedRestaurant ? selectedRestaurant.cuisine : 'A world of flavor'}
          </p>
          <h1>{selectedRestaurant ? `${selectedRestaurant.name} Menu` : 'A menu for every mood.'}</h1>
          <p className="menus-header__description">
            {selectedRestaurant
              ? selectedRestaurant.description
              : 'Explore comfort-food classics, bakery treats, Thai favorites, and more.'}
          </p>
          <div className="menus-header__meta">
            <span>
              <strong>{selectedRestaurant ? selectedRestaurant.menuSections.length : restaurants.length}</strong>
              {selectedRestaurant ? ' menu categories' : ' restaurants'}
            </span>
            <span>Curated core picks</span>
          </div>
          <label className="menus-search">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search restaurants and dishes"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search restaurants or dishes"
            />
          </label>
        </div>

        <div className="menus-header__visual">
          {selectedRestaurant ? (
            <img
              src={selectedRestaurant.image}
              alt={selectedRestaurant.imageAlt}
              fetchPriority="high"
            />
          ) : (
            <div className="menus-mosaic" aria-hidden="true">
              {featuredRestaurants.map((restaurant) => (
                <img key={restaurant.name} src={restaurant.image} alt="" />
              ))}
            </div>
          )}
          <span className="menus-header__photo-label">
            {selectedRestaurant ? selectedRestaurant.name : 'Good food, gathered here'}
          </span>
        </div>
      </header>

      {selectedRestaurant && (
        <Link className="menus-back-link" to="/menu">
          <ArrowLeft size={16} aria-hidden="true" />
          Browse all menus
        </Link>
      )}

      {requestedRestaurant && !selectedRestaurant ? (
        <div className="menus-empty" role="status">
          <h2>We couldn't find that restaurant.</h2>
          <Link to="/menu">Browse all menus</Link>
        </div>
      ) : (
        <>
          {!selectedRestaurant && (
            <nav className="menus-filters" aria-label="Filter menus by cuisine">
              {categories.map((item) => (
                <button
                  className={`menus-filter${category === item ? ' is-selected' : ''}`}
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </nav>
          )}

          <div className="menus-results-bar">
            <div>
              <p className="menus-results-eyebrow">Thoughtfully sorted</p>
              <h2>{selectedRestaurant ? 'Explore the menu' : 'Browse all menus'}</h2>
            </div>
            <p className="menus-results-count">
              {visibleRestaurants.length} {visibleRestaurants.length === 1 ? 'menu' : 'menus'}
            </p>
          </div>

          {visibleRestaurants.length > 0 ? (
            <div className="menus-list">
              {visibleRestaurants.map((restaurant) => (
                <article className="menu-restaurant" key={restaurant.name}>
                  <header className="menu-restaurant__header">
                    <img
                      className="menu-restaurant__image"
                      src={restaurant.image}
                      alt={restaurant.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="menu-restaurant__identity">
                      <p className="menu-restaurant__cuisine">{restaurant.cuisine}</p>
                      <h2>{restaurant.name}</h2>
                      <p className="menu-restaurant__description">{restaurant.description}</p>
                    </div>
                  </header>
                  <div className="menu-category-grid">
                    {restaurant.menuSections.map((section) => (
                      <section className="menu-category" key={section.category}>
                        <h3>
                          {section.category}
                          <span>{section.items.length}</span>
                        </h3>
                        <ul>
                          {section.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="menus-empty" role="status">
              No menu items match your search. Try another restaurant or dish.
            </p>
          )}
        </>
      )}

      <p className="menus-disclaimer">
        Menu panels show representative core picks, not live location-specific
        menus. Items and restaurant availability vary in Canada.
      </p>
    </section>
  )
}

export default Menu
