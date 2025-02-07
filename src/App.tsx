import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Products } from './components/sections/Products';
import { Portfolio } from './components/sections/Portfolio';
import { Sprints } from './components/sections/Sprints';
import { Process } from './components/sections/Process';
import { Pricing } from './components/sections/Pricing';
import { FAQ } from './components/sections/FAQ';
import { Newsletter } from './components/sections/Newsletter';
import { Footer } from './components/sections/Footer';
import { Auth } from './pages/Auth';
import { CustomProjectsPage } from './pages/CustomProjectsPage';
import { MVP30Page } from './pages/MVP30Page';
import { Example } from './pages/Example';
import { AgeCheckSpotter } from './pages/AgeCheckSpotter';
import { EssenturWebsite } from './pages/EssenturWebsite';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={
            <div className="min-h-screen bg-background text-foreground">
              <Navbar />
              <main>
                <Hero />
                <Products />
                <Portfolio />
                <Sprints />
                {/*<Process />*/}
                <Pricing />
                <FAQ />
                {/*<Newsletter />*/}
              </main>
              <Footer />
            </div>
          } />
          <Route path="/auth" element={<Auth />} />
          <Route path="/example" element={<Example />} />
          <Route path="/age-check-spotter" element={<AgeCheckSpotter />} />
          <Route path="/essentur-website" element={<EssenturWebsite />} />
          <Route path="/custom-projects" element={
            <ProtectedRoute>
              <CustomProjectsPage />
            </ProtectedRoute>
          } />
          <Route path="/mvp30" element={
            <ProtectedRoute>
              <MVP30Page />
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;