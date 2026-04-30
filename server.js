import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Mock Live Scores Data
let liveScores = [
  { id: '1', team1: 'Kaizer Chiefs', team2: 'Orlando Pirates', score1: 2, score2: 1, status: 'Live', minute: '45+2' },
  { id: '2', team1: 'Highlanders FC', team2: 'Dynamos FC', score1: 1, score2: 0, status: 'Live', minute: '32' },
  { id: '3', team1: 'Mamelodi Sundowns', team2: 'SuperSport United', score1: 0, score2: 0, status: 'Half-time', minute: '45' },
  { id: '4', team1: 'Zanaco FC', team2: 'Zesco United', score1: 3, score2: 2, status: 'Live', minute: '67' },
  { id: '5', team1: 'Jwaneng Galaxy', team2: 'Gaborone United', score1: 1, score2: 1, status: 'Live', minute: '28' },
];

// Mock Fixtures Data
const fixtures = [
  { id: '1', team1: 'Kaizer Chiefs', team2: 'Orlando Pirates', date: '2025-04-25', time: '15:00', league: 'South African Premier Division' },
  { id: '2', team1: 'Highlanders FC', team2: 'Dynamos FC', date: '2025-04-25', time: '15:30', league: 'Zimbabwean Premier Soccer League' },
  { id: '3', team1: 'Mamelodi Sundowns', team2: 'SuperSport United', date: '2025-04-26', time: '18:00', league: 'South African Premier Division' },
  { id: '4', team1: 'Zanaco FC', team2: 'Zesco United', date: '2025-04-26', time: '16:00', league: 'Zambian Super League' },
  { id: '5', team1: 'Jwaneng Galaxy', team2: 'Gaborone United', date: '2025-04-27', time: '14:00', league: 'Botswana Premier League' },
  { id: '6', team1: 'Sundowns', team2: 'Chiefs', date: '2025-05-02', time: '20:00', league: 'South African Premier Division' },
];

// Mock Standings Data
const standings = {
  'South Africa': [
    { position: 1, team: 'Mamelodi Sundowns', played: 24, wins: 18, draws: 4, losses: 2, points: 58 },
    { position: 2, team: 'Kaizer Chiefs', played: 24, wins: 16, draws: 5, losses: 3, points: 53 },
    { position: 3, team: 'Orlando Pirates', played: 24, wins: 14, draws: 6, losses: 4, points: 48 },
    { position: 4, team: 'SuperSport United', played: 24, wins: 12, draws: 5, losses: 7, points: 41 },
    { position: 5, team: 'AmaZulu FC', played: 24, wins: 10, draws: 7, losses: 7, points: 37 },
  ],
  'Zimbabwe': [
    { position: 1, team: 'Dynamos FC', played: 22, wins: 16, draws: 4, losses: 2, points: 52 },
    { position: 2, team: 'Highlanders FC', played: 22, wins: 14, draws: 5, losses: 3, points: 47 },
    { position: 3, team: 'FC Platinum', played: 22, wins: 12, draws: 6, losses: 4, points: 42 },
    { position: 4, team: 'Bulawayo Chiefs', played: 22, wins: 10, draws: 5, losses: 7, points: 35 },
  ],
  'Zambia': [
    { position: 1, team: 'Zesco United', played: 20, wins: 15, draws: 3, losses: 2, points: 48 },
    { position: 2, team: 'Zanaco FC', played: 20, wins: 13, draws: 4, losses: 3, points: 43 },
    { position: 3, team: 'Nkana FC', played: 20, wins: 11, draws: 5, losses: 4, points: 38 },
    { position: 4, team: 'Power Dynamos', played: 20, wins: 9, draws: 6, losses: 5, points: 33 },
  ],
  'Botswana': [
    { position: 1, team: 'Jwaneng Galaxy', played: 18, wins: 14, draws: 3, losses: 1, points: 45 },
    { position: 2, team: 'Gaborone United', played: 18, wins: 12, draws: 4, losses: 2, points: 40 },
    { position: 3, team: 'Orapa United', played: 18, wins: 10, draws: 5, losses: 3, points: 35 },
    { position: 4, team: 'Mochudi Centre Chiefs', played: 18, wins: 8, draws: 6, losses: 4, points: 30 },
  ],
};

// Mock Competitions Data
const competitions = [
  { id: '1', name: 'South African Premier Division', country: 'South Africa', teams: 16, season: '2024/2025' },
  { id: '2', name: 'Zimbabwean Premier Soccer League', country: 'Zimbabwe', teams: 18, season: '2024/2025' },
  { id: '3', name: 'Zambian Super League', country: 'Zambia', teams: 16, season: '2024/2025' },
  { id: '4', name: 'Botswana Premier League', country: 'Botswana', teams: 14, season: '2024/2025' },
  { id: '5', name: 'Tanzanian Premier League', country: 'Tanzania', teams: 20, season: '2024/2025' },
  { id: '6', name: 'Malawi Super League', country: 'Malawi', teams: 16, season: '2024/2025' },
  { id: '7', name: 'Namibia Premier League', country: 'Namibia', teams: 14, season: '2024/2025' },
  { id: '8', name: 'Angola Girabola', country: 'Angola', teams: 16, season: '2024/2025' },
];

// Endpoints

// Get live scores
app.get('/api/live-scores', (req, res) => {
  res.json(liveScores);
});

// Get fixtures
app.get('/api/fixtures', (req, res) => {
  res.json(fixtures);
});

// Get standings for a specific country
app.get('/api/standings/:country', (req, res) => {
  const { country } = req.params;
  const data = standings[country];
  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ error: 'Country not found' });
  }
});

// Get all countries
app.get('/api/standings', (req, res) => {
  res.json(Object.keys(standings));
});

// Get competitions
app.get('/api/competitions', (req, res) => {
  res.json(competitions);
});

// Simulate live score updates
setInterval(() => {
  liveScores = liveScores.map(match => {
    // Randomly update scores
    const rand1 = Math.random();
    const rand2 = Math.random();
    
    return {
      ...match,
      score1: rand1 > 0.95 ? match.score1 + 1 : match.score1,
      score2: rand2 > 0.95 ? match.score2 + 1 : match.score2,
      minute: match.status === 'Live' ? parseInt(match.minute) + 1 : match.minute,
    };
  });
}, 15000); // Update every 15 seconds

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`\n🚀 Sports API Server running on http://localhost:${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET /api/live-scores`);
  console.log(`  GET /api/fixtures`);
  console.log(`  GET /api/standings`);
  console.log(`  GET /api/standings/:country`);
  console.log(`  GET /api/competitions\n`);
});
