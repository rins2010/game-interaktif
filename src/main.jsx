import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import GamePage from './pages/GamePage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import './styles.css';

function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Navigate to="/dashboard" replace />} />
    <Route path="/game" element={<GamePage />} />
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes></BrowserRouter>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);