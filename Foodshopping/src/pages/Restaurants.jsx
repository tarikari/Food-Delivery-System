import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import RestaurantCard from '../components/RestaurantCard.jsx'
import restaurants from '../data/restaurantData.js'
import './Restaurants.css'

function Restaurants() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const categories = ['All', ...new Set(restaurants.map(({ cuisine }) => cuisine))]

  const filteredRestaurants = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return restaurants.filter((restaurant) => {
      const matchesCategory = category === 'All' || restaurant.cuisine === category
      const menuText = restaurant.menuSections
        .flatMap(({ category: menuCategory, items }) => [menuCategory, ...items])
        .join(' ')
      const matchesSearch =
        !searchTerm ||
        `${restaurant.name} ${restaurant.cuisine} ${restaurant.description} ${menuText}`
          .toLowerCase()
          .includes(searchTerm)

      return matchesCategory && matchesSearch
    })
  }, [category, query])

  return (
    <section className="restaurants-page">
      <header className="restaurants-hero">
        <p className="restaurants-eyebrow">A world of flavor</p>
        <h1>Find your next favorite.</h1>
        <p>
          From bakery mornings to Thai noodles and burger nights, explore a
          table full of different cravings.
        </p>
        <label className="restaurant-search">
          <Search size={19} aria-hidden="true" />
          <span className="visually-hidden">Search restaurants and cuisines</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search restaurants or cuisines"
          />
        </label>
      </header>

      <div className="restaurant-catalog">
        <div className="restaurant-catalog__top">
          <div>
            <p className="restaurants-eyebrow">Curated picks</p>
            <h2>What sounds good?</h2>
          </div>
          <p className="restaurant-result-count">
            {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'spot' : 'spots'}
          </p>
        </div>

        <div className="restaurant-filters" aria-label="Filter by cuisine">
          {categories.map((item) => (
            <button
              className={`restaurant-filter${category === item ? ' is-selected' : ''}`}
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.name} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <p className="restaurant-empty">
            No restaurants match that search. Try another name or cuisine.
          </p>
        )}

        <p className="restaurant-disclaimer">
          Menu panels show representative core picks, not live location-specific
          menus. Items and restaurant availability vary in Canada.
        </p>
      </div>
    </section>
  )
}

export default Restaurants