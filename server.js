// 1. Bring in the Express framework to handle network communication
import express from 'express';
const app = express();
const PORT = 5000;

// Middleware to let our server read incoming JSON data packets
app.use(express.json());

// 2. Our Master In-Memory Database (Moves from Frontend to Backend!)
let flightsDatabase = [
  {
    id: 1,
    number: 'AI-101',
    airline: 'Air India',
    origin: 'DEL',
    dest: 'BOM',
    weather: 'Stormy',
    congestion: 'High',
    riskScore: 90,
  },
  {
    id: 2,
    number: '6E-204',
    airline: 'IndiGo',
    origin: 'CCU',
    dest: 'GOI',
    weather: 'Clear',
    congestion: 'Low',
    riskScore: 10,
  },
  {
    id: 3,
    number: 'SG-87',
    airline: 'SpiceJet',
    origin: 'BOM',
    dest: 'DEL',
    weather: 'Rainy',
    congestion: 'Medium',
    riskScore: 50,
  },
];

// 3. API Endpoint 1: Send the current flight log to whoever requests it
app.get('/api/flights', (req, res) => {
  console.log('📡 Frontend is requesting flight data...');
  res.json(flightsDatabase);
});

// 4. API Endpoint 2: Receive telemetry from "aircraft sensors" and calculate risk
app.post('/api/flights/inject', (req, res) => {
  const { number, airline, origin, dest, weather, congestion } = req.body;

  // Moving our deterministic logic engine entirely to the backend server
  let risk = 10;
  if (weather === 'Stormy') risk += 50;
  if (weather === 'Heavy Fog') risk += 40;
  if (weather === 'Rainy') risk += 25;
  if (congestion === 'High') risk += 30;
  if (congestion === 'Medium') risk += 15;
  const calculatedRisk = Math.min(risk, 100);

  const incomingTelemetry = {
    id: flightsDatabase.length + 1,
    number: number.toUpperCase(),
    airline,
    origin: origin || 'DEL',
    dest: dest.toUpperCase(),
    weather,
    congestion,
    riskScore: calculatedRisk,
  };

  // Push straight into our permanent server storage
  flightsDatabase.push(incomingTelemetry);
  console.log(
    `✈️ Successfully ingested telemetry for flight ${number}. Calculated Risk: ${calculatedRisk}%`
  );

  // Send back a success confirmation packet to the sender
  res.status(201).json(incomingTelemetry);
});

// 5. Fire up the server to listen on Port 5000
app.listen(PORT, () => {
  console.log(
    `🚀 SkyDelay Control Tower Server is live and listening on http://localhost:${PORT}`
  );
});
