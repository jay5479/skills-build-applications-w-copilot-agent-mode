import { NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

const navItems = [
  { name: 'Users', to: '/users' },
  { name: 'Activities', to: '/activities' },
  { name: 'Teams', to: '/teams' },
  { name: 'Leaderboard', to: '/leaderboard' },
  { name: 'Workouts', to: '/workouts' }
];

function App() {
  return (
    <main className="container py-4">
      <div className="d-flex flex-column gap-4">
        <header className="bg-primary text-white rounded-4 shadow-sm p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <span className="badge bg-light text-primary mb-2">OctoFit Tracker</span>
              <h1 className="display-6 fw-bold mb-0">Fitness dashboard</h1>
            </div>
            <small className="text-white-50">
              Codespace-aware API: {import.meta.env.VITE_CODESPACE_NAME ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev` : 'http://localhost:8000'}
            </small>
          </div>
        </header>

        <nav className="navbar navbar-expand-lg bg-body-tertiary rounded-4 shadow-sm">
          <div className="container-fluid px-3">
            <div className="navbar-nav w-100 d-flex flex-wrap gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `nav-link px-3 py-2 rounded-pill ${isActive ? 'bg-primary text-white' : 'text-body-secondary'}`}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/users" element={<Users />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </div>
    </main>
  );
}

export default App;
