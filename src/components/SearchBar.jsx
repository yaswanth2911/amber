import './SearchBar.css'

const SearchBar = ({variant = 'large', onSearch}) => {
  return (
    <div className={`searchbar ${variant}`}>
      <input type="text" placeholder="Search by City University or Property" />

      <button onClick={onSearch}>🔍</button>
    </div>
  )
}

export default SearchBar
