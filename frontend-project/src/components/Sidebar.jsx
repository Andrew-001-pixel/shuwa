import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const loggedIn = localStorage.getItem('loggedIn');
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    window.dispatchEvent(new Event('auth-change'));
    navigate('/login', { replace: true });
  };

  if (!loggedIn) {
    return null;
  }

  return (
    <div className="flex min-h-screen">
      <div className={`${isOpen ? 'w-64' : 'w-20'} bg-indigo-700 text-white transition-all duration-300 shadow-lg flex flex-col`}>
        <div className="p-4 border-b border-indigo-600">
          <div className="flex items-center justify-between">
            {isOpen && <h1 className="text-2xl font-bold">BTBS</h1>}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 hover:bg-indigo-600 rounded transition-colors"
            >
              {isOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="p-4 border-b border-indigo-600">
            <p className="text-sm text-indigo-200">User: {username}</p>
          </div>
        )}

        <nav className="flex-grow p-4 space-y-2">
          <NavLink to="/passengers" label="Passengers" isOpen={isOpen} />
          <NavLink to="/routes" label="Routes" isOpen={isOpen} />
          <NavLink to="/tickets" label="Tickets" isOpen={isOpen} />
          <NavLink to="/reports" label="Reports" isOpen={isOpen} />
        </nav>

        <div className="p-4 border-t border-indigo-600">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            {isOpen ? 'Logout' : 'Out'}
          </button>
        </div>
      </div>

      <div className="flex-grow bg-gray-50" />
    </div>
  );
};

const NavLink = ({ to, label, isOpen }) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-600 transition-colors"
    >
      {isOpen && <span className="font-medium">{label}</span>}
    </Link>
  );
};

export default Sidebar;