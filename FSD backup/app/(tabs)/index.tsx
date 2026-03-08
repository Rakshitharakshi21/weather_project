import { StyleSheet, ScrollView, Text, TextInput, TouchableOpacity, Alert, View, Share } from "react-native";
import { useEffect, useState } from "react";
import WeatherCard from "../../components/WeatherCard";

const BACKEND = "http://localhost:5000/api/weather";

export default function HomeScreen() {
  const [city, setCity] = useState("Chennai");
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (cityName: string) => {
    try {
      setLoading(true);
      const resp = await fetch(`${BACKEND}/${encodeURIComponent(cityName)}`);
      const data = await resp.json();
      if (!resp.ok) {
        Alert.alert("Error", data.message || "City not found");
        setWeatherData(null);
        return;
      }
      setWeatherData(data);
    } catch (error: unknown) {
      Alert.alert("Error", "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const onShare = async (text: string) => {
    try {
      await Share.share({ message: text });
    } catch (err) {
      /* ignore */
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Weather App</Text>

      {/* Search Box */}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Enter city name"
          placeholderTextColor="#9CA3AF"
          value={city}
          onChangeText={setCity}
        />

        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() => fetchWeather(city)}
        >
          <Text style={styles.searchText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* 5-day Forecast */}
      {weatherData && !loading && (
        <View>
          <Text style={styles.subTitle}>{weatherData.city} — 5 Day Forecast</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontal}>
            {weatherData.forecast.map((f: any) => (
              <View key={f.date} style={styles.cardWrap}>
                <WeatherCard
                  date={f.date}
                  temperature={f.avgTemp}
                  condition={f.condition}
                  high={f.maxTemp}
                  low={f.minTemp}
                  rain={0}
                  wind={f.wind}
                  humidity={f.humidity}
                />
                <TouchableOpacity style={styles.shareBtn} onPress={() => onShare(`${weatherData.city} ${f.date}: ${f.condition}, ${f.avgTemp}°`)}>
                  <Text style={styles.shareText}>Share</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {loading && <Text style={styles.loading}>Loading...</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0B1220",
    paddingBottom: 30,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 60,
    marginBottom: 20,
  },
  searchBox: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#111827",
    color: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginRight: 10,
  },
  searchBtn: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 18,
    justifyContent: "center",
    borderRadius: 12,
  },
  searchText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  loading: {
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 20,
  },
  subTitle: {
    color: "#E6EEF8",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 24,
    marginBottom: 12,
  },
  horizontal: {
    paddingLeft: 12,
  },
  cardWrap: {
    width: 260,
    marginRight: 12,
    alignItems: "center",
  },
  shareBtn: {
    marginTop: 8,
    backgroundColor: "#374151",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  shareText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
