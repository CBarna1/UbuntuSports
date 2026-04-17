import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faBars, faSearch } from '@fortawesome/free-solid-svg-icons';
import Sidebar from './Sidebar';

const Navbar: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search for:', searchQuery);
  };

  return (
    <>
      <nav className="w-screen fixed top-0 left-0 z-50 bg-[#222] shadow-lg text-white px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex-shrink-0">
          <Link to="/" className="text-[#ffb300] font-bold text-xl md:text-2xl hover:text-white transition-colors">
            UbuntuSports
          </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-center">
          <form className="w-full max-w-md" onSubmit={handleSearch}>
            <div className="flex bg-white rounded">
              <input
                type="text"
                placeholder="Search sports news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 text-[#222] outline-none"
              />
              <button type="submit" className="bg-[#ffb300] text-[#222] px-4 py-2 font-bold hover:bg-yellow-400 transition-colors">
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </div>
          </form>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ffb300] transition-colors">
              <FontAwesomeIcon icon={faFacebook} size="lg" />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ffb300] transition-colors">
              <FontAwesomeIcon icon={faXTwitter} size="lg" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ffb300] transition-colors">
              <FontAwesomeIcon icon={faInstagram} size="lg" />
            </a>
          </div>
          <button
            className="text-white hover:text-[#ffb300] transition-colors text-2xl"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </nav>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
};

export default Navbar;
