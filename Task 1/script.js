// ** IMPORTANT: Replace 'YOUR_API_KEY' with the key you got from OpenWeatherMap **
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608';
const searchButton = document.getElementById('search-button');
const cityInput = document.getElementById('city-input');
const weatherDataDisplay = document.getElementById('weather-data');

// Function to fetch weather data from the API
async function fetchWeather(city) {
    // 1. Construct the API URL
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    
    // Clear previous data and show a loading message
    weatherDataDisplay.innerHTML = '<p>Loading weather data...</p>';

    try {
        // 2. Fetch the data using the modern 'fetch' API
        const response = await fetch(apiUrl);
        
        // Check if the response was successful (status 200)
        if (!response.ok) {
            // Throw an error if city is not found or other API issue
            throw new Error('City not found or API error.');
        }

        // 3. Convert the response to a JSON object
        const data = await response.json();
        
        // 4. Display the data on the webpage
        displayWeatherData(data);

    } catch (error) {
        // 5. Handle any errors during the fetch process
        console.error('Fetch error:', error);
        weatherDataDisplay.innerHTML = `<p class="error-message">Error: ${error.message}. Please try again.</p>`;
    }
}

// Function to dynamically update the HTML with the received data
function displayWeatherData(data) {
    // Extract key pieces of information from the JSON object
    const cityName = data.name;
    const country = data.sys.country;
    const temp = data.main.temp;
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed; // Speed in m/s because of &units=metric

    // Create the HTML content to insert into the webpage
    weatherDataDisplay.innerHTML = `
        <div class="weather-card">
            <h2>${cityName}, ${country}</h2>
            <p class="temperature">${temp.toFixed(1)}°C</p>
            <p class="description">${description.charAt(0).toUpperCase() + description.slice(1)}</p>
            <div class="details">
                <p>Humidity: <span>${humidity}%</span></p>
                <p>Wind Speed: <span>${windSpeed} m/s</span></p>
            </div>
        </div>
    `;
}


// Event listener: Run the fetchWeather function when the button is clicked
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim(); // Get the city name and remove spaces
    if (city) {
        fetchWeather(city);
    } else {
        weatherDataDisplay.innerHTML = '<p class="error-message">Please enter a city name.</p>';
    }
});

// Optional: Fetch weather for a default city on page load
fetchWeather('New York');