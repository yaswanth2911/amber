import './PropertyCard.css'

const PropertyCard = ({image, title, location, price, rating, tag}) => {
  return (
    <div className="property-card">
      {/* Image */}
      <div className="property-image">
        <img src={image} alt={title} />

        {/* Wishlist */}
        <div className="wishlist">❤️</div>

        {/* Tag */}
        {tag && <div className="tag">{tag}</div>}
      </div>

      {/* Details */}
      <div className="property-info">
        <h3>{title}</h3>
        <p className="location">{location}</p>

        <div className="bottom">
          <span className="price">£{price}/week</span>
          <span className="rating">⭐ {rating}</span>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard
