import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { EngagementModel } from './components/EngagementModel';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AboutSubPage } from './pages/AboutSubPage';
import { ServiceSubPage } from './pages/ServiceSubPage';
import { TechnologySubPage } from './pages/TechnologySubPage';
import { ArchitectureSubPage } from './pages/ArchitectureSubPage';
import { MethodologySubPage } from './pages/MethodologySubPage';
import { PlatformsCatalogPage } from './pages/PlatformsCatalogPage';
import { ContactPage } from './pages/ContactPage';

function MainLandingPage() {
  return (
    <>
      <Hero />
      <Services />
      <Products />
      <EngagementModel />
      <CTA />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white flex flex-col justify-between">
        <Navbar />
        <Routes>
          <Route path="/" element={<MainLandingPage />} />
          <Route path="/about/:slug" element={<AboutSubPage />} />
          <Route path="/about" element={<Navigate to="/about/company" replace />} />
          <Route path="/services/:slug" element={<ServiceSubPage />} />
          <Route path="/services" element={<Navigate to="/services/software-development" replace />} />
          <Route path="/technologies/:slug" element={<TechnologySubPage />} />
          <Route path="/technologies" element={<Navigate to="/technologies/python" replace />} />
          <Route path="/architecture/:slug" element={<ArchitectureSubPage />} />
          <Route path="/architecture" element={<Navigate to="/architecture/cloud-native" replace />} />
          <Route path="/methodology/:slug" element={<MethodologySubPage />} />
          <Route path="/methodology" element={<Navigate to="/methodology/fbsc" replace />} />
          <Route path="/platforms" element={<PlatformsCatalogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}