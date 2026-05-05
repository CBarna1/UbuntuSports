import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Football from './pages/Football';
import OtherSports from './pages/OtherSports';
import Fixtures from './pages/Fixtures';
import LiveScores from './pages/LiveScores';
import Competitions from './pages/Competitions';
import Players from './pages/Players';
import Opinion from './pages/Opinion';
import About from './pages/About';
import Search from './pages/Search';

const AppRouter: React.FC = () => (
  <Router>
    <Navbar />
    <div className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/football" element={<Football />} />
        <Route path="/other-sports" element={<OtherSports />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/live-scores" element={<LiveScores />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/players" element={<Players />} />
        <Route path="/opinion" element={<Opinion />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  </Router>
);

export default AppRouter;
