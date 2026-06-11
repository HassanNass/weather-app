
function CurrentWeather({ selectedDay }) {
	return(
		<div className="curr-weather-card">
			<h2>{selectedDay.dt_txt}</h2>
			<h1>{(selectedDay.main.temp - 273.15).toFixed(1)}°C</h1>
			<p>{selectedDay.weather[0].description}</p>
			<div className="curr-weather-details">
				<p>
					<strong>Humidity: </strong>{selectedDay.main.humidity}%
				</p>
				<p>
					<strong>Wind Speed: </strong>{selectedDay.wind.speed}m/s
				</p>
			</div>
		</div>
	)
}

export default CurrentWeather
