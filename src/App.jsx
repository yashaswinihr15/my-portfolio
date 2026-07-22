import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Github } from './sections/Github';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="relative w-full overflow-x-hidden">
      {/* Background ambient light */}
      <div className="fixed top-0 left-0 right-0 h-[500px] bg-primary/10 rounded-[100%] blur-[150px] -z-50 pointer-events-none opacity-50 translate-y-[-50%]"></div>
      
      <Navbar />
      
      <main className="flex flex-col items-center w-full">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Github />
        <Resume />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
