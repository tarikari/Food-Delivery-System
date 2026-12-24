import { useMemo, useState } from 'react'
import { ArrowLeft, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import restaurants from '../data/restaurantData.js'
import './Menu.css'

function Menu() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const requestedRestaurant = searchParams.get('restaurant')
  const selectedRestaurant = restaurants.find(
    ({ name }) => name.toLowerCase() === requestedRestaurant?.toLowerCase(),
  )

  const visibleRestaurants = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    const source = selectedRestaurant ? [selectedRestaurant] : restaurants

    if (!searchTerm) return source

    return source.filter((restaurant) => {
      const menuText = restaurant.menuSections
        .flatMap(({ category, items }) => [category, ...items])
        .join(' ')

      return `${restaurant.name} ${restaurant.cuisine} ${menuText}`
        .toLowerCase()
        .includes(searchTerm)
    })
  }, [query, selectedRestaurant])

  return (
    <section className="menus-page">
      <header className="menus-header">
        <p className="menus-eyebrow">Fresh ideas for every craving</p>
        <h1>{selectedRestaurant ? `${selectedRestaurant.name} Menu` : 'All Restaurant Menus'}</h1>
        <p>
          Browse organized menu picks from bakeries, fast food, Thai kitchens,
          and more.
        </p>
        <label className="menus-search">
          <Search size={19} aria-hidden="true" />
          <span className="visually-hidden">Search menus and dishes</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search restaurants or dishes"
          />
        </label>
      </header>

      {selectedRestaurant && (
        <Link className="menus-back-link" to="/menu">
          <ArrowLeft size={16} aria-hidden="true" />
          Browse all menus
        </Link>
      )}

      {requestedRestaurant && !selectedRestaurant ? (
        <div className="menus-empty">
          <h2>We couldn't find that restaurant.</h2>
          <Link to="/menu">Browse all menus</Link>
        </div>
      ) : visibleRestaurants.length > 0 ? (
        <div className="menus-list">
          {visibleRestaurants.map((restaurant) => (
            <article className="menu-restaurant" key={restaurant.name}>
              <header className="menu-restaurant__header">
                <div>
                  <p className="menu-restaurant__cuisine">{restaurant.cuisine}</p>
                  <h2>{restaurant.name}</h2>
                </div>
                <p className="menu-restaurant__description">{restaurant.description}</p>
              </header>
              <div className="menu-category-grid">
                {restaurant.menuSections.map((section) => (
                  <section className="menu-category" key={section.category}>
                    <h3>{section.category}</h3>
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
        <p className="menus-empty">
          No menu items match your search. Try another restaurant or dish.
        </p>
      )}

      <p className="menus-disclaimer">
        These are representative core menu picks, not live location-specific
        menus. Items and restaurant availability vary in Canada.
      </p>
    </section>
  )
}

export default Menu