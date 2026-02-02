import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import QuestionPage from './pages/QuestionPage';
import Admin from './pages/Admin';
import Dashboard from './pages/Dashboard';
import Flashcards from './pages/Flashcards';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <div className="container nav-content">
            <Link to="/" className="logo">ConcursoQuiz</Link>
            <nav>
              <NavLink to="/">Matérias</NavLink>
              <NavLink to="/flashcards">Revisão (24h)</NavLink>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/admin">Cadastro de Questões</NavLink>
            </nav>
          </div>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/question/:subject/:subtopic" element={<QuestionPage />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/flashcards" element={<Flashcards />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  return (
    <Link to={to} className={isActive ? 'active' : ''}>
      {children}
    </Link>
  );
}

export default App;
