import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

function TemperatureChart({ forecast }) {
  if (!forecast) return null;

  const data = {
    labels: forecast.list.slice(0, 8).map(i =>
      new Date(i.dt_txt).getHours() + ":00"
    ),
    datasets: [
      {
        label: "Temperature (°C)",
        data: forecast.list.slice(0, 8).map(i => i.main.temp),

        borderColor: "#00c6ff", // 🔥 bright line
        backgroundColor: "rgba(0,198,255,0.2)",
        tension: 0.4, // smooth curve
        pointRadius: 4,
        pointBackgroundColor: "#ffffff",
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // 🔥 IMPORTANT

    plugins: {
      legend: {
        labels: {
          color: "#ffffff"
        }
      },
      tooltip: {
        backgroundColor: "#000",
        titleColor: "#fff",
        bodyColor: "#fff"
      }
    },

    scales: {
      x: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "rgba(255,255,255,0.1)"
        }
      },
      y: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "rgba(255,255,255,0.1)"
        }
      }
    }
  };

  return (
    <div style={{ height: "250px", width: "100%" }}>
      <Line data={data} options={options} />
    </div>
  );
}

export default TemperatureChart;