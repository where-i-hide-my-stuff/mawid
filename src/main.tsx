import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './theme/theme';
import { DesignSystem } from './pages/DesignSystem';
import './styles/index.css';
createRoot(document.getElementById('root')!).render(
  <StrictMode><ThemeProvider><HashRouter><Routes><Route path="*" element={<DesignSystem />} /></Routes></HashRouter></ThemeProvider></StrictMode>
);
