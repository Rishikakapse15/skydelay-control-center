import { useState, useEffect } from 'react';
export default function App() {
  // 1. Initialize flights as an empty list
  const [flights, setFlights] = useState([]);

  // 2. Automatically grab the live data from our server when the dashboard loads
  useEffect(() => {
    fetch('/api/flights')
      .then((response) => response.json())
      .then((data) => setFlights(data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  // 2. State to track whatever the user types into the search bar
  const [searchTerm, setSearchTerm] = useState('');

  // 3. The Rule Engine Function (Calculates the risk score deterministically)
  const calculateRisk = (weather, congestion) => {
    let risk = 10; // Base baseline risk
    if (weather === 'Stormy') risk += 50;
    if (weather === 'Heavy Fog') risk += 40;
    if (weather === 'Rainy') risk += 25;
    if (congestion === 'High') risk += 30;
    if (congestion === 'Medium') risk += 15;
    return Math.min(risk, 100); // Caps risk at 100%
  };

  // 4. FILTER LOGIC: Filter flights based on what the user types (ignores uppercase/lowercase)
  const filteredFlights = flights.filter(
    (flight) =>
      flight.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.airline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.dest.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        padding: '30px',
        fontFamily: 'Segoe UI, sans-serif',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        minHeight: '100vh',
      }}
    >
      {/* Header Section */}
      <header
        style={{
          borderBottom: '1px solid #334155',
          paddingBottom: '20px',
          marginBottom: '30px',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '28px', color: '#38bdf8' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '10px',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="#38bdf8"
              style={{
                width: '40px',
                height: '40px',
                transform: 'rotate(45deg)',
              }}
            >
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5L21 16z" />
            </svg>
          </div>{' '}
          SkyDelay - Operations Control Center
        </h1>
        <p style={{ margin: '5px 0 0 0', color: '#94a3b8', fontSize: '14px' }}>
          Live Delay Risk Analyzer
        </p>
      </header>

      {/* Interactive Search Bar Component */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="🔍 Search by Flight Number, Airline, or Destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // Updates the searchTerm state instantly on keystroke
          style={{
            width: '100%',
            maxWidth: '500px',
            padding: '12px 16px',
            borderRadius: '6px',
            border: '1px solid #475569',
            backgroundColor: '#1e293b',
            color: '#fff',
            fontSize: '16px',
            outline: 'none',
          }}
        />
      </div>

      {/* Grid Layout for Flight Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredFlights.length > 0 ? (
          filteredFlights.map((flight) => {
            const riskScore = calculateRisk(flight.weather, flight.congestion);

            // Determine color palette based on risk levels
            const badgeColor =
              riskScore > 60
                ? '#ef4444'
                : riskScore > 30
                ? '#f97316'
                : '#22c55e';

            return (
              <div
                key={flight.id}
                style={{
                  border: '1px solid #334155',
                  padding: '20px',
                  borderRadius: '8px',
                  backgroundColor: '#1e293b',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.5)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: '#38bdf8',
                      textTransform: 'uppercase',
                      backgroundColor: '#0c4a6e',
                      padding: '4px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    {flight.airline}
                  </span>
                  <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>
                    {flight.number}
                  </span>
                </div>

                <p style={{ margin: '8px 0', fontSize: '15px' }}>
                  Route:{' '}
                  <strong>
                    {flight.origin} ➔ {flight.dest}
                  </strong>
                </p>
                <p
                  style={{
                    margin: '6px 0',
                    fontSize: '14px',
                    color: '#94a3b8',
                  }}
                >
                  Weather:{' '}
                  <span style={{ color: '#f1f5f9' }}>{flight.weather}</span>
                </p>
                <p
                  style={{
                    margin: '6px 0',
                    fontSize: '14px',
                    color: '#94a3b8',
                  }}
                >
                  Terminal Traffic:{' '}
                  <span style={{ color: '#f1f5f9' }}>{flight.congestion}</span>
                </p>

                {/* Visual Risk Metric Gauge */}
                <div style={{ marginTop: '20px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '13px',
                      marginBottom: '4px',
                      fontWeight: 'bold',
                    }}
                  >
                    <span>Computed Risk Matrix:</span>
                    <span style={{ color: badgeColor }}>{riskScore}%</span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: '6px',
                      backgroundColor: '#334155',
                      borderRadius: '3px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${riskScore}%`,
                        height: '100%',
                        backgroundColor: badgeColor,
                        transition: 'width 0.3s ease',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p style={{ color: '#94a3b8', gridColumn: '1/-1' }}>
            No active flights found matching your search parameters.
          </p>
        )}
      </div>
    </div>
  );
}
