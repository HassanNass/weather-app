# Weather App

A React-based Weather App that allows users to search for a city and view its weather forecast. The application retrieves weather data from the OpenWeather API and displays the current weather conditions along with a multi-day forecast. Users can select a forecast day to view detailed weather information for that specific date.

## What I Learned

Through this project, I gained practical experience working with external APIs in React and handling asynchronous data fetching using the Fetch API. I strengthened my understanding of state management with the useState hook and learned how to manage loading and error states to improve the user experience. Additionally, I practiced component communication through props and worked with dynamic rendering based on API responses.

* Fetching data from external APIs
* Working with asynchronous JavaScript using async/await
* Managing application state with useState
* Handling loading and error states
* Passing data and functions through props
* Rendering dynamic lists using .map()
* Conditional rendering in React
* Converting and formatting data for display
* Structuring a React application using reusable components

## Prerequisites

* Node.js (version 18 or later recommended)
* npm (included with Node.js)
* A free OpenWeatherMap API key — sign up at https://openweathermap.org

## How to Run It Locally

To run this project on your local machine:

* Clone the repository:

  git clone https://github.com/HassanNass/weather-app.git

* Navigate to the project directory:

  cd weather-app

* Install dependencies:

  npm install

* Create a `.env` file in the project root and add your OpenWeather API key:

  VITE_WEATHER_API_KEY=your_api_key_here

* Start the development server:

  npm run dev

Open your browser and visit the URL displayed in the terminal (typically http://localhost:5173 for Vite projects).
