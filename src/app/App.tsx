import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MissionVision } from './components/MissionVision';
import { Products } from './components/Products';
import { Services } from './components/Services';
import { Ecosystem } from './components/Ecosystem';
import { Team } from './components/Team';
import { Research } from './components/Research';
import { Credentials } from './components/Credentials';
import { Blog } from './components/Blog';
import { About } from './components/About';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <MissionVision />
      <Products />
      <Services />
      <Ecosystem />
      <Team />
      <Research />
      <Credentials />
      <Blog />
      <About />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}