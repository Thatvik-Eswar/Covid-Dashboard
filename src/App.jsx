import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [indiaData, setIndiaData] = useState(null);
  const [stateData, setStateData] = useState(null);
  const [historyData, setHistoryData] = useState(null);

  useEffect(() => {
    // Fetch India-wide data
    fetch("https://disease.sh/v3/covid-19/countries/india")
      .then((res) => res.json())
      .then((data) => setIndiaData(data))
      .catch((err) => console.error("Error fetching India data:", err));

    // Fetch state-wise data
    fetch("https://disease.sh/v3/covid-19/gov/india")
      .then((res) => res.json())
      .then((data) => setStateData(data.states))
      .catch((err) => console.error("Error fetching state data:", err));

    // Fetch India historical data
    fetch("https://disease.sh/v3/covid-19/historical/india?lastdays=30")
      .then((res) => res.json())
      .then((data) => {
        const timeline = data.timeline;
        const formatted = Object.keys(timeline.cases).map((date) => ({
          date,
          cases: timeline.cases[date],
          recovered: timeline.recovered[date],
          deaths: timeline.deaths[date],
        }));
        setHistoryData(formatted);
      })
      .catch((err) => console.error("Error fetching historical data:", err));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">COVID-19 India Dashboard</h1>

      {/* India Data */}
      {indiaData ? (
        <div className="p-4 rounded-lg shadow bg-white">
          <h2 className="text-xl font-semibold">India Summary</h2>
          <p>Cases: {indiaData.cases.toLocaleString()}</p>
          <p>Recovered: {indiaData.recovered.toLocaleString()}</p>
          <p>Deaths: {indiaData.deaths.toLocaleString()}</p>
          <p>Updated: {new Date(indiaData.updated).toLocaleString()}</p>
        </div>
      ) : (
        <p>Loading India data...</p>
      )}

      {/* Chart */}
      {historyData ? (
        <div className="p-4 rounded-lg shadow bg-white">
          <h2 className="text-xl font-semibold mb-4">
            Last 30 Days Trends (India)
          </h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={historyData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="cases" stroke="#8884d8" />
              <Line type="monotone" dataKey="recovered" stroke="#82ca9d" />
              <Line type="monotone" dataKey="deaths" stroke="#ff4d4f" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p>Loading chart...</p>
      )}

      {/* State Data */}
      {stateData ? (
        <div className="p-4 rounded-lg shadow bg-white">
          <h2 className="text-xl font-semibold">State-wise Data</h2>
          <ul className="grid grid-cols-2 gap-4">
            {stateData.map((state, idx) => (
              <li key={idx} className="p-2 border rounded">
                <strong>{state.state}</strong>
                <br /> Cases: {state.cases.toLocaleString()}
                <br /> Deaths: {state.deaths.toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>Loading state data...</p>
      )}
    </div>
  );
}

export default App;