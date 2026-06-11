import { useState } from "react"

function SearchBar({ onSearch }) {
	const [city, setCity] = useState("")

	function handleCity(e) {
		setCity(e.target.value)
	}
  
  return (
	<div className="search-container">
    	<input type="text" 
			   value={city} 
			   onChange={handleCity}
			   placeholder="Enter a city..." />
		<button className="btn-search"
				onClick={() => onSearch(city)}
		>Search</button>
	</div>
  )
}

export default SearchBar
