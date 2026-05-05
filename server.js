import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Football-Data.org API Configuration
const API_KEY = '4a3c1a22e79a4b57bc70a37fcd3b12ff';
const API_BASE = 'https://api.football-data.org/v4';

// Competitions mapping
const competitionCodes = {
  'South Africa': 'SA',
  'CAF Champions League': 'CL',
  'CAF Confederation Cup': 'CC',
};

// Helper function to fetch from football-data.org
const fetchFromAPI = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: { 'X-Auth-Token': API_KEY }
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API fetch error:', error);
    return null;
  }
};

// Mock fallback data for when API is unavailable
let mockLiveScores = [
  { id: '1', team1: 'Kaizer Chiefs', team2: 'Orlando Pirates', score1: 2, score2: 1, status: 'Live', minute: '45+2', logo1: 'https://upload.wikimedia.org/wikipedia/en/f/f6/Kaizer_Chiefs_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/6/65/Orlando_Pirates_FC.png' },
  { id: '2', team1: 'Mamelodi Sundowns', team2: 'SuperSport United', score1: 0, score2: 0, status: 'Half-time', minute: '45', logo1: 'https://upload.wikimedia.org/wikipedia/en/b/b5/Mamelodi_Sundowns.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/8/8c/SuperSport_United_FC.png' },
];
let liveScores = [
  { id: '1', team1: 'Kaizer Chiefs', team2: 'Orlando Pirates', score1: 2, score2: 1, status: 'Live', minute: '45+2', logo1: 'https://upload.wikimedia.org/wikipedia/en/f/f6/Kaizer_Chiefs_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/6/65/Orlando_Pirates_FC.png' },
  { id: '2', team1: 'Highlanders FC', team2: 'Dynamos FC', score1: 1, score2: 0, status: 'Live', minute: '32', logo1: 'https://upload.wikimedia.org/wikipedia/en/e/e7/Highlanders_FC_Zimbabwe.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/b/b3/Dynamos_FC_Zimbabwe.png' },
  { id: '3', team1: 'Mamelodi Sundowns', team2: 'SuperSport United', score1: 0, score2: 0, status: 'Half-time', minute: '45', logo1: 'https://upload.wikimedia.org/wikipedia/en/b/b5/Mamelodi_Sundowns.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/8/8c/SuperSport_United_FC.png' },
  { id: '4', team1: 'Zanaco FC', team2: 'Zesco United', score1: 3, score2: 2, status: 'Live', minute: '67', logo1: 'https://upload.wikimedia.org/wikipedia/en/2/29/Zanaco_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Zesco_United_FC.png' },
  { id: '5', team1: 'Jwaneng Galaxy', team2: 'Gaborone United', score1: 1, score2: 1, status: 'Live', minute: '28', logo1: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Jwaneng_Galaxy_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/c/c5/Gaborone_United_FC.png' },
];

// Mock Fixtures Data
const fixtures = [
  { id: '1', team1: 'Kaizer Chiefs', team2: 'Orlando Pirates', date: '2025-04-25', time: '15:00', league: 'South African Premier Division', logo1: 'https://upload.wikimedia.org/wikipedia/en/f/f6/Kaizer_Chiefs_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/6/65/Orlando_Pirates_FC.png' },
  { id: '2', team1: 'Highlanders FC', team2: 'Dynamos FC', date: '2025-04-25', time: '15:30', league: 'Zimbabwean Premier Soccer League', logo1: 'https://upload.wikimedia.org/wikipedia/en/e/e7/Highlanders_FC_Zimbabwe.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/b/b3/Dynamos_FC_Zimbabwe.png' },
  { id: '3', team1: 'Mamelodi Sundowns', team2: 'SuperSport United', date: '2025-04-26', time: '18:00', league: 'South African Premier Division', logo1: 'https://upload.wikimedia.org/wikipedia/en/b/b5/Mamelodi_Sundowns.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/8/8c/SuperSport_United_FC.png' },
  { id: '4', team1: 'Zanaco FC', team2: 'Zesco United', date: '2025-04-26', time: '16:00', league: 'Zambian Super League', logo1: 'https://upload.wikimedia.org/wikipedia/en/2/29/Zanaco_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Zesco_United_FC.png' },
  { id: '5', team1: 'Jwaneng Galaxy', team2: 'Gaborone United', date: '2025-04-27', time: '14:00', league: 'Botswana Premier League', logo1: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Jwaneng_Galaxy_FC.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/c/c5/Gaborone_United_FC.png' },
  { id: '6', team1: 'Sundowns', team2: 'Chiefs', date: '2025-05-02', time: '20:00', league: 'South African Premier Division', logo1: 'https://upload.wikimedia.org/wikipedia/en/b/b5/Mamelodi_Sundowns.png', logo2: 'https://upload.wikimedia.org/wikipedia/en/f/f6/Kaizer_Chiefs_FC.png' },
];

// Mock Standings Data
const standings = {
  'South Africa': [
    { position: 1, team: 'Mamelodi Sundowns', played: 24, wins: 18, draws: 4, losses: 2, points: 58, logo: 'https://upload.wikimedia.org/wikipedia/en/b/b5/Mamelodi_Sundowns.png' },
    { position: 2, team: 'Kaizer Chiefs', played: 24, wins: 16, draws: 5, losses: 3, points: 53, logo: 'https://upload.wikimedia.org/wikipedia/en/f/f6/Kaizer_Chiefs_FC.png' },
    { position: 3, team: 'Orlando Pirates', played: 24, wins: 14, draws: 6, losses: 4, points: 48, logo: 'https://upload.wikimedia.org/wikipedia/en/6/65/Orlando_Pirates_FC.png' },
    { position: 4, team: 'SuperSport United', played: 24, wins: 12, draws: 5, losses: 7, points: 41, logo: 'https://upload.wikimedia.org/wikipedia/en/8/8c/SuperSport_United_FC.png' },
    { position: 5, team: 'AmaZulu FC', played: 24, wins: 10, draws: 7, losses: 7, points: 37, logo: 'https://upload.wikimedia.org/wikipedia/en/d/d8/AmaZulu_FC.png' },
  ],
  'Zimbabwe': [
    { position: 1, team: 'Dynamos FC', played: 22, wins: 16, draws: 4, losses: 2, points: 52, logo: 'https://upload.wikimedia.org/wikipedia/en/b/b3/Dynamos_FC_Zimbabwe.png' },
    { position: 2, team: 'Highlanders FC', played: 22, wins: 14, draws: 5, losses: 3, points: 47, logo: 'https://upload.wikimedia.org/wikipedia/en/e/e7/Highlanders_FC_Zimbabwe.png' },
    { position: 3, team: 'FC Platinum', played: 22, wins: 12, draws: 6, losses: 4, points: 42, logo: 'https://upload.wikimedia.org/wikipedia/en/4/43/FC_Platinum_Zimbabwe.png' },
    { position: 4, team: 'Bulawayo Chiefs', played: 22, wins: 10, draws: 5, losses: 7, points: 35, logo: 'https://upload.wikimedia.org/wikipedia/en/9/91/Bulawayo_Chiefs_FC.png' },
  ],
  'Zambia': [
    { position: 1, team: 'Zesco United', played: 20, wins: 15, draws: 3, losses: 2, points: 48, logo: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Zesco_United_FC.png' },
    { position: 2, team: 'Zanaco FC', played: 20, wins: 13, draws: 4, losses: 3, points: 43, logo: 'https://upload.wikimedia.org/wikipedia/en/2/29/Zanaco_FC.png' },
    { position: 3, team: 'Nkana FC', played: 20, wins: 11, draws: 5, losses: 4, points: 38, logo: 'https://upload.wikimedia.org/wikipedia/en/8/8d/Nkana_FC.png' },
    { position: 4, team: 'Power Dynamos', played: 20, wins: 9, draws: 6, losses: 5, points: 33, logo: 'https://upload.wikimedia.org/wikipedia/en/5/51/Power_Dynamos_FC.png' },
  ],
  'Botswana': [
    { position: 1, team: 'Jwaneng Galaxy', played: 18, wins: 14, draws: 3, losses: 1, points: 45, logo: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Jwaneng_Galaxy_FC.png' },
    { position: 2, team: 'Gaborone United', played: 18, wins: 12, draws: 4, losses: 2, points: 40, logo: 'https://upload.wikimedia.org/wikipedia/en/c/c5/Gaborone_United_FC.png' },
    { position: 3, team: 'Orapa United', played: 18, wins: 10, draws: 5, losses: 3, points: 35, logo: 'https://upload.wikimedia.org/wikipedia/en/7/75/Orapa_United_FC.png' },
    { position: 4, team: 'Mochudi Centre Chiefs', played: 18, wins: 8, draws: 6, losses: 4, points: 30, logo: 'https://upload.wikimedia.org/wikipedia/en/6/6a/Mochudi_Centre_Chiefs.png' },
  ],
};

// Mock Competitions Data
const competitions = [
  { id: '1', name: 'South African Premier Division', country: 'South Africa', teams: 16, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/0/06/Premier_Soccer_League_South_Africa_Logo.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/a/ay/Flag_of_South_Africa.svg' },
  { id: '2', name: 'Zimbabwean Premier Soccer League', country: 'Zimbabwe', teams: 18, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/2/2e/ZimbabwePremierSoccerLeague.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Flag_of_Zimbabwe.svg' },
  { id: '3', name: 'Zambian Super League', country: 'Zambia', teams: 16, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/3/3f/ZambianSuperLeague.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Flag_of_Zambia.svg' },
  { id: '4', name: 'Botswana Premier League', country: 'Botswana', teams: 14, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/BotswanaPremierLeague.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_Botswana.svg' },
  { id: '5', name: 'Tanzanian Premier League', country: 'Tanzania', teams: 20, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/7/78/TanzanianPremierLeague.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Flag_of_Tanzania.svg' },
  { id: '6', name: 'Malawi Super League', country: 'Malawi', teams: 16, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/c/c5/MalawiSuperLeague.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Flag_of_Malawi.svg' },
  { id: '7', name: 'Namibia Premier League', country: 'Namibia', teams: 14, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/8/8e/NamibiaPremierLeague.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_Namibia.svg' },
  { id: '8', name: 'Angola Girabola', country: 'Angola', teams: 16, season: '2024/2025', logo: 'https://upload.wikimedia.org/wikipedia/en/9/97/AngolaGirabola.png', flag: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Angola.svg' },
];

// Endpoints

// Get live scores and recent matches
app.get('/api/live-scores', async (req, res) => {
  try {
    // Fetch matches from multiple competitions
    const saMatches = await fetchFromAPI('/competitions/SA/matches?status=LIVE,IN_PLAY');
    const clMatches = await fetchFromAPI('/competitions/CL/matches?status=LIVE,IN_PLAY');
    
    const matches = [];
    
    if (saMatches?.matches) {
      matches.push(...saMatches.matches.map(m => ({
        id: m.id,
        team1: m.homeTeam.name,
        team2: m.awayTeam.name,
        score1: m.score.fullTime.home !== null ? m.score.fullTime.home : m.score.current.home,
        score2: m.score.fullTime.away !== null ? m.score.fullTime.away : m.score.current.away,
        status: m.status === 'IN_PLAY' ? 'Live' : 'Scheduled',
        minute: m.minute || '0',
        logo1: m.homeTeam.crest || '',
        logo2: m.awayTeam.crest || '',
        competition: m.competition.name,
      })));
    }
    
    if (clMatches?.matches) {
      matches.push(...clMatches.matches.map(m => ({
        id: m.id,
        team1: m.homeTeam.name,
        team2: m.awayTeam.name,
        score1: m.score.fullTime.home !== null ? m.score.fullTime.home : m.score.current.home,
        score2: m.score.fullTime.away !== null ? m.score.fullTime.away : m.score.current.away,
        status: m.status === 'IN_PLAY' ? 'Live' : 'Scheduled',
        minute: m.minute || '0',
        logo1: m.homeTeam.crest || '',
        logo2: m.awayTeam.crest || '',
        competition: m.competition.name,
      })));
    }
    
    res.json(matches.length > 0 ? matches : mockLiveScores);
  } catch (error) {
    console.error('Error fetching live scores:', error);
    res.json(mockLiveScores);
  }
});

// Get fixtures
app.get('/api/fixtures', async (req, res) => {
  try {
    const saFixtures = await fetchFromAPI('/competitions/SA/matches?status=SCHEDULED');
    
    if (saFixtures?.matches) {
      const fixtures = saFixtures.matches.slice(0, 10).map(m => ({
        id: m.id,
        team1: m.homeTeam.name,
        team2: m.awayTeam.name,
        date: m.utcDate.split('T')[0],
        time: m.utcDate.split('T')[1].slice(0, 5),
        league: m.competition.name,
        logo1: m.homeTeam.crest || '',
        logo2: m.awayTeam.crest || '',
      }));
      res.json(fixtures);
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error('Error fetching fixtures:', error);
    res.json([]);
  }
});

// Get standings for a specific country/competition
app.get('/api/standings/:country', async (req, res) => {
  try {
    const { country } = req.params;
    const code = competitionCodes[country] || 'SA';
    
    const standings = await fetchFromAPI(`/competitions/${code}/standings`);
    
    if (standings?.standings && standings.standings[0]?.table) {
      const table = standings.standings[0].table.map(entry => ({
        position: entry.position,
        team: entry.team.name,
        played: entry.playedGames,
        wins: entry.won,
        draws: entry.draw,
        losses: entry.lost,
        points: entry.points,
        logo: entry.team.crest || '',
      }));
      res.json(table);
    } else {
      res.status(404).json({ error: 'Competition not found' });
    }
  } catch (error) {
    console.error('Error fetching standings:', error);
    res.status(500).json({ error: 'Unable to fetch standings' });
  }
});

// Newsletter subscription storage
let newsletterSubscribers = [];

// Newsletter subscription endpoint
app.post('/api/newsletter/subscribe', (req, res) => {
  const { email } = req.body;
  
  if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  
  // Check if already subscribed
  if (newsletterSubscribers.some(sub => sub.email === email)) {
    return res.status(400).json({ error: 'Already subscribed with this email' });
  }
  
  // Add subscriber with timestamp
  newsletterSubscribers.push({
    email,
    subscribed: new Date(),
    active: true
  });
  
  console.log(`✅ New newsletter subscriber: ${email}`);
  
  res.json({ 
    success: true, 
    message: 'Successfully subscribed to UbuntuSports newsletter! You will receive updates every two weeks.' 
  });
});

// Get newsletter subscribers (for admin)
app.get('/api/newsletter/subscribers', (req, res) => {
  res.json({
    count: newsletterSubscribers.length,
    subscribers: newsletterSubscribers
  });
});

// Get all available competitions
app.get('/api/standings', async (req, res) => {
  try {
    res.json(Object.keys(competitionCodes));
  } catch (error) {
    console.error('Error fetching competitions list:', error);
    res.json(['South Africa', 'CAF Champions League']);
  }
});

// Get competitions with details
app.get('/api/competitions', async (req, res) => {
  try {
    const competitions = await fetchFromAPI('/competitions?plan=TIER_ONE');
    
    if (competitions?.competitions) {
      const filtered = competitions.competitions
        .filter(c => c.area?.name === 'South Africa' || c.name.includes('CAF'))
        .slice(0, 8)
        .map(c => ({
          id: c.id,
          name: c.name,
          country: c.area?.name || 'Africa',
          teams: c.numberOfAvailableSeasons || 16,
          season: `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`,
          logo: c.emblem || '',
          flag: c.area?.ensignUrl || '',
        }));
      res.json(filtered);
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error('Error fetching competitions:', error);
    res.json([]);
  }
});

// Newsletter subscription storage
let newsletterSubscribers = [];

// Newsletter subscription endpoint
app.post('/api/newsletter/subscribe', (req, res) => {
  const { email } = req.body;
  
  if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  
  // Check if already subscribed
  if (newsletterSubscribers.some(sub => sub.email === email)) {
    return res.status(400).json({ error: 'Already subscribed with this email' });
  }
  
  // Add subscriber with timestamp
  newsletterSubscribers.push({
    email,
    subscribed: new Date(),
    active: true
  });
  
  console.log(`✅ New newsletter subscriber: ${email}`);
  
  res.json({ 
    success: true, 
    message: 'Successfully subscribed to UbuntuSports newsletter! You will receive updates every two weeks.' 
  });
});

// Get newsletter subscribers (for admin)
app.get('/api/newsletter/subscribers', (req, res) => {
  res.json({
    count: newsletterSubscribers.length,
    subscribers: newsletterSubscribers
  });
});

// Server startup
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`\n🚀 Sports API Server running on http://localhost:${PORT}`);
  console.log(`📊 Using Football-Data.org API for real-time data`);
  console.log(`🔑 API Key: ${API_KEY.slice(0, 8)}...`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET /api/live-scores      - Live matches`);
  console.log(`  GET /api/fixtures         - Upcoming fixtures`);
  console.log(`  GET /api/standings        - Get countries list`);
  console.log(`  GET /api/standings/:country - League standings`);
  console.log(`  GET /api/competitions     - All competitions`);
  console.log(`  POST /api/newsletter/subscribe - Subscribe to newsletter\n`);
});
