import './CityCard.css'

const CityCard = ({image, name}) => {
  return (
    <div className="city-card">
      <img src={image} alt={name} />

      <div className="city-overlay">
        <h3>{name}</h3>
      </div>
    </div>
  )
}

export default CityCard
