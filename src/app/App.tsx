import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Products } from './components/sections/Products';
import { EngagementModel } from './components/sections/EngagementModel';
import { CTA } from './components/sections/CTA';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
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