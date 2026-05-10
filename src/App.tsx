import { Hero } from './components/Hero';
import { ActionButtons } from './components/ActionButtons';
import { Pricing } from './components/Pricing';
import { Features } from './components/Features';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-[#183B7A] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#4169E1] via-[#183B7A] to-[#0f254d] text-white selection:bg-white/20 overflow-x-hidden">
      <Navbar />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto px-4 pt-28 pb-12 flex flex-col gap-10 md:max-w-xl"
      >
        <Hero />
        <ActionButtons />
        <Pricing />
        <Features />
        <WhyChooseUs />
        <Footer />
      </motion.div>
    </div>
  );
}

export default App;
