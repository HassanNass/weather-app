
function ForecastCard({ day, onClick }) {
	return (
		<div className="forecast-card" onClick={() => onClick(day)}>
			<h3>{day.dt_txt}</h3>
			<p>{(day.main.temp - 273.15).toFixed(1)}°C</p>
			<p>{day.weather[0].description}</p>
		</div>
	)
}

export default ForecastCard
