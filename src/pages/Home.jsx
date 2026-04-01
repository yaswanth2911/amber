import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import CityCard from '../components/CityCard'
import PropertyCard from '../components/PropertyCard'
import Footer from '../components/Footer'

import './Home.css'

const Home = () => {
  // 🔹 Cities Data
  const cities = [
    {
      name: 'London',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad',
    },
    {
      name: 'Liverpool',
      image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad',
    },
    {
      name: 'Manchester',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231',
    },
    {
      name: 'Birmingham',
      image: 'https://images.unsplash.com/photo-1564594985645-4427056e3f2c',
    },
  ]

  // 🔹 Properties Data
  const properties = [
    {
      title: 'AXO New Cross',
      location: 'London',
      price: 260,
      rating: 4.5,
      tag: 'No Visa No Pay',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
    },
    {
      title: 'iQ Student Housing',
      location: 'Manchester',
      price: 220,
      rating: 4.3,
      tag: 'Best Deal',
      image: 'https://images.unsplash.com/photo-1560448075-bb485b067938',
    },
    {
      title: 'Urban Student Village',
      location: 'Liverpool',
      price: 200,
      rating: 4.6,
      tag: 'Popular',
      image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4',
    },
    {
      title: 'The Heights',
      location: 'Birmingham',
      price: 240,
      rating: 4.4,
      tag: 'New',
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb',
    },
  ]

  return (
    <>
      <Navbar />
      <Hero />
      <Stats />

      {/* 🔥 Popular Cities */}
      <section className="section">
        <h2>Search by City</h2>

        <div className="cities-grid">
          {cities.map((city, index) => (
            <CityCard key={index} {...city} />
          ))}
        </div>
      </section>

      {/* 🔥 Properties */}
      <section className="section">
        <h2>Popular Properties</h2>

        <div className="property-grid">
          {properties.map((item, index) => (
            <PropertyCard key={index} {...item} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home
