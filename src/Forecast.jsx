import ForecastCard from "./ForecastCard"

function Forecast({ weatherData, onSelectDay}) {
	return(
		<div className="forecast">
			{weatherData.map((day) => (
				<ForecastCard key={day.dt}
							  day={day}
							  onClick={onSelectDay}
				/>
			))}
		</div>
	)
}

export default Forecast
