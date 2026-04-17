import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => (
  <>
    {isOpen && (
      <div
        className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      ></div>
    )}
    <aside
      className={`fixed left-0 top-0 w-64 h-screen bg-[#222] text-white z-50 transition-transform duration-300 ease-in-out pt-20 overflow-y-auto ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <button
        className="absolute top-4 right-4 text-white hover:text-[#ffb300] transition-colors text-2xl"
        onClick={onClose}
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>
      <nav className="flex flex-col">
        <Link
          to="/"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Home
        </Link>
        <Link
          to="/football"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Football
        </Link>
        <Link
          to="/other-sports"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Other Sports
        </Link>
        <Link
          to="/fixtures"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Fixtures & Results
        </Link>
        <Link
          to="/live-scores"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Live Scores
        </Link>
        <Link
          to="/competitions"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Competitions
        </Link>
        <Link
          to="/players"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Player Profiles
        </Link>
        <Link
          to="/opinion"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          Opinion
        </Link>
        <Link
          to="/about"
          onClick={onClose}
          className="block px-6 py-3 text-white hover:bg-gray-800 hover:text-[#ffb300] border-b border-gray-700 transition-colors"
        >
          About
        </Link>
      </nav>
    </aside>
  </>
);

export default Sidebar;
