import "./App.css"
import SearchBar from "./SearchBar.jsx"
import { useState } from "react"
import CurrentWeather from "./CurrentWeather.jsx"
import Forecast from "./Forecast.jsx"

function App() {
  const [weatherdata, setWeatherData] = useState([])
  const [selectedDay, setSelectedDay] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)
  
  async function handleSearch(city) {
    try{
    setIsLoading(true)
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY
    const response = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`)
    const data = await response.json()
    const second_res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${data[0].lat}&lon=${data[0].lon}&appid=${apiKey}`)
    const weatherData =await second_res.json()
    const dailyData = weatherData.list.filter(item => item.dt_txt.includes("12:00:00"))
    setWeatherData(dailyData)
    setSelectedDay(dailyData[0])
    setIsLoading(false)
    }
    catch{
      setIsError(true)
    }
  }

  function handleSelectDay(day) {
    setSelectedDay(day)
  }

  return (
    <div className="container">
      <h1>Weather App</h1>
      <SearchBar onSearch={handleSearch} />
      {selectedDay.main ? <CurrentWeather selectedDay={selectedDay} /> : null}
      <Forecast weatherData={weatherdata}
                onSelectDay={handleSelectDay}
      />
    </div>
  )
}

export default App
