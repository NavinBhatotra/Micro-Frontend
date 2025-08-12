import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// Lazy load remote applications
const Remote1App = lazy(() => import('remote1/App'));
const Remote2App = lazy(() => import('remote2/App'));

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="nav">
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
        Home
      </Link>
      <Link to="/remote1" className={location.pathname === '/remote1' ? 'active' : ''}>
        Remote App 1
      </Link>
      <Link to="/remote2" className={location.pathname === '/remote2' ? 'active' : ''}>
        Remote App 2
      </Link>
    </nav>
  );
};

const Home = () => (
  <div className="content">
    <h2>Welcome to Micro Frontend Architecture</h2>
    <p>This is the shell application that orchestrates multiple micro frontends.</p>
    <div className="features">
      <h3>Features:</h3>
      <ul>
        <li>Module Federation for component sharing</li>
        <li>Independent deployment of micro frontends</li>
        <li>Shared routing and navigation</li>
        <li>Isolated development and testing</li>
      </ul>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="App">
        <header className="header">
          <h1>🚀 Micro Frontend Shell</h1>
          <p>Orchestrating React micro frontends with Module Federation</p>
        </header>

        <Navigation />

        <main>
          <Suspense fallback={<div className="loading">Loading remote application...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/remote1" element={<Remote1App />} />
              <Route path="/remote2" element={<Remote2App />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </Router>
  );
}

export default App;
