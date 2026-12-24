import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function RestaurantCard({ restaurant }) {
  return (
    <article className="restaurant-card">
      <div className="restaurant-card__art">
        <img
          src={restaurant.image}
          alt={restaurant.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="restaurant-card__art-label">{restaurant.name}</span>
      </div>
      <div className="restaurant-card__body">
        <span className="restaurant-card__cuisine">{restaurant.cuisine}</span>
        <h2>{restaurant.name}</h2>
        <p>{restaurant.description}</p>
        <Link
          className="restaurant-menu-link"
          to={`/menu?restaurant=${encodeURIComponent(restaurant.name)}`}
        >
          Official menu
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default RestaurantCard