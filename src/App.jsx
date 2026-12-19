import { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { apps, roleAccess } from './data/data';
import Home from './pages/Home';
import AppPage from './pages/AppPage';
import Clients from './pages/Clients';
import ClientCall from './pages/ClientCall';
import DesignSystem from './pages/DesignSystem';
import './layout.css';

export default function App() {
  const [role, setRole] = useState('admin');
  const allowed = apps.filter(a => roleAccess[role].includes(a.id));

  return (
    <BrowserRouter>
      <div className="shell">
        <aside className="side">
          <div className="brand">One Home</div>
          <nav className="nav" aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            {allowed.map(a => <NavLink key={a.id} to={a.path}>{a.label}</NavLink>)}
            <NavLink to="/design">Design system</NavLink>
          </nav>
          <label className="field role">
            Viewing as
            <select className="input" value={role} onChange={e => setRole(e.target.value)}>
              <option value="admin">Admin (all 5 apps)</option>
              <option value="editor">Editor (Projects, Clients)</option>
            </select>
          </label>
        </aside>
        <main className="content">
          <Routes>
            <Route path="/" element={<Home role={role} />} />
            {allowed.filter(a => a.id !== 'clients').map(a => (
              <Route key={a.id} path={a.path} element={<AppPage appId={a.id} />} />
            ))}
            {roleAccess[role].includes('clients') && <Route path="/clients" element={<Clients />} />}
            {roleAccess[role].includes('clients') && <Route path="/clients/:id" element={<ClientCall role={role} />} />}
            <Route path="/design" element={<DesignSystem />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
