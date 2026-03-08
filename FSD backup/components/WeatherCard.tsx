import { View, Text, StyleSheet } from "react-native";

// 🔹 Format a provided date string or use today
const formatDate = (isoDate?: string) => {
  const d = isoDate ? new Date(isoDate) : new Date();

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return {
    day: days[d.getDay()],
    date: `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
  };
};

// 🔹 Weather icon mapper
const getWeatherIcon = (condition?: string) => {
  if (!condition) return "🌤️";
  const c = condition.toLowerCase();

  if (c.includes("clear")) return "☀️";
  if (c.includes("cloud")) return "☁️";
  if (c.includes("rain")) return "🌧️";
  if (c.includes("drizzle")) return "🌦️";
  if (c.includes("thunder") || c.includes("storm")) return "⛈️";
  if (c.includes("mist") || c.includes("haze") || c.includes("fog") || c.includes("smoke")) return "🌫️";
  if (c.includes("snow") || c.includes("sleet")) return "❄️";
  if (c.includes("wind") || c.includes("breeze")) return "💨";

  return "🌤️";
};

type Props = {
  date?: string;
  temperature: number;
  condition: string;
  high: number;
  low: number;
  rain: number;
  wind: number;
  humidity: number;
};

export default function WeatherCard({
  date: dateProp,
  temperature,
  condition,
  high,
  low,
  rain,
  wind,
  humidity,
}: Props) {
  const { day, date } = formatDate(dateProp);
  const icon = getWeatherIcon(condition);

  return (
    <View style={styles.card}>
      {/* 📅 Dynamic Day & Date */}
      <Text style={styles.day}>{day}</Text>
      <Text style={styles.date}>{date}</Text>

      {/* 🌤 Dynamic Weather Icon */}
      <Text style={styles.icon}>{icon}</Text>

      {/* 🌡 Temperature */}
      <Text style={styles.temp}>{temperature}°</Text>
      <Text style={styles.condition}>{condition}</Text>

      {/* 🔼 High / Low */}
      <Text style={styles.hl}>H:{high}°  L:{low}°</Text>

      {/* 🌧 Extra Info */}
      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Text style={styles.infoValue}>{rain}%</Text>
          <Text style={styles.infoLabel}>Rain</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoValue}>{wind} km/h</Text>
          <Text style={styles.infoLabel}>Wind</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoValue}>{humidity}%</Text>
          <Text style={styles.infoLabel}>Humidity</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0F172A",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  day: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  date: {
    color: "#CBD5E1",
    fontSize: 16,
    marginBottom: 10,
  },
  icon: {
    fontSize: 80,
    marginVertical: 10,
  },
  temp: {
    color: "#FFFFFF",
    fontSize: 64,
    fontWeight: "700",
  },
  condition: {
    color: "#CBD5E1",
    fontSize: 18,
    textTransform: "capitalize",
    marginBottom: 8,
  },
  hl: {
    color: "#94A3B8",
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  infoBox: {
    alignItems: "center",
    flex: 1,
  },
  infoValue: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  infoLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },
});
