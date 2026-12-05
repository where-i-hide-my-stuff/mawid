import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './theme/theme';
import { DesignSystem } from './pages/DesignSystem';
import { Layout } from './ui/Layout';
import { Home } from './pages/Home';
import { Doctors } from './pages/Doctors';
import { Book } from './pages/Book';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import './styles/index.css';
createRoot(document.getElementById('root')!).render(
  <StrictMode><ThemeProvider><HashRouter><Routes>
    <Route path="/design-system" element={<DesignSystem />} />
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="doctors" element={<Doctors />} />
      <Route path="book" element={<Book />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes></HashRouter></ThemeProvider></StrictMode>
);
