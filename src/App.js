import React, { useState, useEffect } from 'react';
import './styles/App.css';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  const handleAuthenticated = (result) => {
    setUserInfo(result || null);
    setIsAuthenticated(true);

    if (result?.token) {
      localStorage.setItem("token", result.token);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUserInfo(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      setUserInfo({ token, user: { username: "admin" } });
    }
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <span className="app__brand">📶 WiFi Control Frontend</span>

        {isAuthenticated ? (
          <button onClick={handleLogout}>Cerrar sesión</button>
        ) : null}
      </header>

      <main className="app__content">
        {isAuthenticated ? (
          <Dashboard user={userInfo?.user} />
        ) : (
          <Home onAuthenticated={handleAuthenticated} />
        )}
      </main>
    </div>
  );
}

export default App;