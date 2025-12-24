import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Campaigns from './components/Campaigns';
import Rankings from './components/Rankings';
import Tools from './components/Tools';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Campaigns />
      <Rankings />
      <Tools />
      <Contact />
    </div>
  );
}

export default App;
