import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import SmoothScroll from './components/layout/SmoothScroll';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { RouteTransitionShell } from './components/layout/RouteTransitionShell';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Companies } from './pages/Companies';
import { CompanyIdle } from './pages/CompanyIdle';
import { CompanyRift } from './pages/CompanyRift';
import { CompanyBulletproof } from './pages/CompanyBulletproof';
import { Research } from './pages/Research';
import { Contact } from './pages/Contact';

function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--foreground)] selection:text-[var(--background)]">
      {/* Global Background Texture */}
      <div className="fixed inset-0 pointer-events-none z-[-1] bg-paper-texture"></div>

      <Navbar />

      <RouteTransitionShell>
        <Outlet />
      </RouteTransitionShell>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="companies" element={<Companies />} />
              <Route path="companies/idle" element={<CompanyIdle />} />
              <Route path="companies/rift" element={<CompanyRift />} />
              <Route path="companies/bulletproof" element={<CompanyBulletproof />} />
              <Route path="research" element={<Research />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Routes>
        </HashRouter>
      </SmoothScroll>
    </ThemeProvider>
  );
}