const axios = require("axios");

// Helper to pick the most frequent element in an array
const mostFrequent = (arr) => {
  const counts = {};
  let max = 0;
  let most = null;
  for (const v of arr) {
    counts[v] = (counts[v] || 0) + 1;
    if (counts[v] > max) {
      max = counts[v];
      most = v;
    }
  }
  return most;
};

exports.getWeather = async (req, res) => {
  const city = req.params.city;

  try {
    // Use the 5-day / 3-hour forecast endpoint and group by date
    const response = await axios.get("https://api.openweathermap.org/data/2.5/forecast", {
      params: {
        q: city,
        appid: process.env.API_KEY,
        units: "metric",
      },
    });

    const list = response.data.list || [];

    // Group items by date (YYYY-MM-DD)
    const groups = {};
    for (const item of list) {
      const date = item.dt_txt.split(" ")[0];
      groups[date] = groups[date] || [];
      groups[date].push(item);
    }

    // Take the first 5 consecutive dates
    const dates = Object.keys(groups).slice(0, 5);

    const forecast = dates.map((date) => {
      const items = groups[date];
      const temps = items.map((i) => i.main.temp);
      const mins = items.map((i) => i.main.temp_min);
      const maxs = items.map((i) => i.main.temp_max);
      const humidities = items.map((i) => i.main.humidity);
      const winds = items.map((i) => i.wind.speed);
      const conditions = items.map((i) => i.weather[0].main);
      const icons = items.map((i) => i.weather[0].icon);

      return {
        date,
        avgTemp: Math.round(temps.reduce((a, b) => a + b, 0) / temps.length),
        minTemp: Math.round(Math.min(...mins)),
        maxTemp: Math.round(Math.max(...maxs)),
        humidity: Math.round(humidities.reduce((a, b) => a + b, 0) / humidities.length),
        wind: Math.round(winds.reduce((a, b) => a + b, 0) / winds.length),
        condition: mostFrequent(conditions),
        icon: icons[0] || null,
      };
    });

    res.json({ city: response.data.city.name, forecast });
  } catch (error) {
    res.status(404).json({ message: "City not found" });
  }
};
