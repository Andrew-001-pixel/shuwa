import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import PassengersList from './pages/PassengersList';
import PassengersForm from './pages/PassengersForm';
import RoutesList from './pages/RoutesList';
import RoutesForm from './pages/RoutesForm';
import TicketsList from './pages/TicketsList';
import TicketsForm from './pages/TicketsForm';
import Reports from './pages/Reports';

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('loggedIn'));

  // Listen for auth state changes
  useEffect(() => {
    const handleAuthChange = () => {
      setLoggedIn(!!localStorage.getItem('loggedIn'));
    };
    
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {!loggedIn ? (
          <>
            <Navbar />
            <main className="flex-grow bg-gray-50 py-8">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
            </main>
          </>
        ) : (
          <>
            <div className="flex flex-grow">
              <Sidebar />
              <main className="flex-grow bg-gray-50 py-8">
                <Routes>
                  <Route path="/passengers" element={<PassengersList />} />
                  <Route path="/passengers/create" element={<PassengersForm />} />
                  <Route path="/passengers/edit/:id" element={<PassengersForm />} />
                  <Route path="/routes" element={<RoutesList />} />
                  <Route path="/routes/create" element={<RoutesForm />} />
                  <Route path="/routes/edit/:id" element={<RoutesForm />} />
                  <Route path="/tickets" element={<TicketsList />} />
                  <Route path="/tickets/create" element={<TicketsForm />} />
                  <Route path="/tickets/edit/:id" element={<TicketsForm />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/" element={<Navigate to="/passengers" replace />} />
                  <Route path="*" element={<Navigate to="/passengers" replace />} />
                </Routes>
              </main>
            </div>
            <footer className="bg-white border-t py-4 text-center text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Bus Ticket Booking System (BTBS)
            </footer>
          </>
        )}
      </div>
    </Router>
  );
}

export default App;