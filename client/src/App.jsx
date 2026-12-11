
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [status, setStatus] = useState("Checking backend...");
  const [error, setError] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/health`
        );

        setStatus(response.data.message);
      } catch (err) {
        setError("Could not connect to the backend.");
        console.error(err);
      }
    };

    checkBackend();
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>DevTrack</h1>
      <h2>Frontend - Backend Integration</h2>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <p style={{ color: "green" }}>{status}</p>
      )}
    </div>
  );
}

export default App;
