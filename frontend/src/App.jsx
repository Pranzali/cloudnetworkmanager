
import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [servers, setServers] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch current monitoring data and history
  const fetchServers = async () => {

    setLoading(true);
    setError("");

    try {

      // Request the latest server status
      const response = await fetch(
        "/api/monitor"
      );

      if (!response.ok) {
        throw new Error("Unable to fetch server information");
      }

      const data = await response.json();

      setServers(data);

      // Request previous monitoring records
      const historyResponse = await fetch(
        "/api/history"
      );

      if (!historyResponse.ok) {
        throw new Error("Unable to fetch monitoring history");
      }

      const historyData = await historyResponse.json();

      setHistory(historyData);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };

  // Load data and refresh every 30 seconds
  useEffect(() => {

    fetchServers();

    const interval = setInterval(() => {
      fetchServers();
    }, 30000);

    // Stop the timer when the component is removed
    return () => clearInterval(interval);

  }, []);

  // Calculate server statistics
  const onlineServers = servers.filter(
    server => server.status === "Online"
  ).length;

  const offlineServers = servers.filter(
    server => server.status === "Offline"
  ).length;

  // Format timestamps for display
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };


  return (

    <div className="dashboard">

      <header className="header">

        <div>
          <h1>Cloud Monitor</h1>
          <p>Network Monitoring Dashboard</p>
        </div>

        <button onClick={fetchServers} disabled={loading}>
          {loading ? "Checking..." : "Refresh"}
        </button>

      </header>


      <section className="stats">

        <div className="stat-card">
          <h2>{servers.length}</h2>
          <p>Total Servers</p>
        </div>

        <div className="stat-card online">
          <h2>{onlineServers}</h2>
          <p>Servers Online</p>
        </div>

        <div className="stat-card offline">
          <h2>{offlineServers}</h2>
          <p>Servers Offline</p>
        </div>

      </section>


      {error && <p className="error">{error}</p>}


      <section className="server-section">

        <h2>Current Server Status</h2>

        {servers.map(server => (

          <div className="server-card" key={server.name}>

            <div>
              <h3>{server.name}</h3>

              <p>{server.url}</p>

              <p>
                Response Time:{" "}
                {server.response_time !== null
                  ? `${server.response_time} ms`
                  : "Unavailable"}
              </p>

              <p>
                HTTP Status: {server.status_code ?? "Unavailable"}
              </p>

            </div>

            <span
              className={
                server.status === "Online"
                  ? "status online"
                  : "status offline"
              }
            >
              {server.status}
            </span>

          </div>

        ))}

      </section>


      <section className="server-section history-section">

        <h2>Monitoring History</h2>

        <p className="history-description">
          Previous server availability checks
        </p>

        {history.length === 0 ? (

          <p>No monitoring history available yet.</p>

        ) : (

          <div className="history-list">

            {[...history].reverse().map((record, index) => (

              <div
                className="history-card"
                key={`${record.name}-${record.checked_at}-${index}`}
              >

                <div>
                  <h3>{record.name}</h3>

                  <p>
                    Checked: {formatTime(record.checked_at)}
                  </p>

                  <p>
                    Response:{" "}
                    {record.response_time !== null
                      ? `${record.response_time} ms`
                      : "Unavailable"}
                  </p>
                </div>

                <span
                  className={
                    record.status === "Online"
                      ? "status online"
                      : "status offline"
                  }
                >
                  {record.status}
                </span>

              </div>

            ))}

          </div>

        )}

      </section>


      <footer>
        Cloud Network Monitor | React + Flask
      </footer>

    </div>

  );

}

export default App;
