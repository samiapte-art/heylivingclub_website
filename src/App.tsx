import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Mail, Menu, X, ChevronRight } from 'lucide-react';

// --- Types ---
type Page = 'home' | 'products' | 'about' | 'contact';

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }: { currentPage: Page, setCurrentPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Products', value: 'products' },
    { label: 'About', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-[72px] flex items-center bg-white/80 backdrop-blur-md border-b border-border-subtle ${isScrolled ? 'shadow-sm' : ''}`}>
      <div className="max-w-[1200px] mx-auto w-full px-6 flex justify-between items-center">
        <button 
          onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
          className="text-[20px] font-semibold tracking-tight cursor-pointer"
        >
          HeyLiving Club
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => setCurrentPage(item.value)}
              className={`text-sm font-medium transition-colors hover:text-primary-text ${currentPage === item.value ? 'text-primary-text' : 'text-secondary-text'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setCurrentPage('products')}
            className="bg-primary-text text-white px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            View Products <ArrowRight size={16} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-[72px] left-0 right-0 bg-white border-b border-border-subtle p-6 flex flex-col gap-6 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => { setCurrentPage(item.value); setIsMobileMenuOpen(false); }}
                className="text-lg font-medium text-left"
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => { setCurrentPage('products'); setIsMobileMenuOpen(false); }}
              className="bg-primary-text text-white px-5 py-3 rounded-xl text-center font-medium"
            >
              View Products
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }: { onExplore: () => void }) => (
  <section className="pt-[140px] pb-[100px] text-center px-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-[14px] font-semibold tracking-[0.1em] text-secondary-text uppercase mb-6 block">
        Hey Living Club
      </span>
      <h1 className="text-[40px] md:text-[56px] font-semibold leading-[1.1] tracking-tight mb-6 max-w-[800px] mx-auto">
        Building software for everyday living
      </h1>
      <p className="text-[18px] md:text-[20px] text-secondary-text max-w-[600px] mx-auto mb-10 leading-relaxed">
        HeyLiving Club is a product studio creating simple, thoughtful apps that improve daily life.
      </p>
      
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <span className="px-4 py-2 bg-border-subtle/50 rounded-full text-sm font-medium">PlanNPlate</span>
        <span className="px-4 py-2 bg-border-subtle/50 rounded-full text-sm font-medium">Pawtchi</span>
      </div>

      <button 
        onClick={onExplore}
        className="bg-primary-text text-white px-8 py-4 rounded-full text-base font-medium flex items-center gap-2 mx-auto hover:opacity-90 transition-all hover:scale-[1.02]"
      >
        Explore products <ArrowRight size={20} />
      </button>
    </motion.div>
  </section>
);

const BentoGrid = ({ onNavigate }: { onNavigate: (p: Page) => void }) => {
  const cards = [
    {
      id: 'plannplate',
      title: 'PlanNPlate',
      subtitle: 'Meal planning made simple.',
      description: 'Import recipes from anywhere. Plan weekly meals. Generate grocery lists automatically.',
      cta: 'View PlanNPlate →',
      className: 'md:col-span-2 row-span-1',
      bg: 'bg-white'
    },
    {
      id: 'pawtchi',
      title: 'Pawtchi',
      subtitle: 'Smarter pet care.',
      description: 'Track routines. Monitor health. Organize your pet\'s daily life.',
      cta: 'View Pawtchi →',
      className: 'md:col-span-1 row-span-1',
      bg: 'bg-white'
    },
    {
      id: 'ecosystem',
      title: 'The HeyLiving ecosystem',
      content: 'We build focused apps solving everyday problems.',
      extra: 'Today: PlanNPlate, Pawtchi. Tomorrow: More everyday tools.',
      className: 'md:col-span-1 row-span-1',
      bg: 'bg-white'
    },
    {
      id: 'philosophy',
      title: 'How we build',
      content: 'Simple beats complex. Utility beats noise. Design matters. Everyday problems matter.',
      className: 'md:col-span-1 row-span-1',
      bg: 'bg-white'
    },
    {
      id: 'contact',
      title: 'Get in touch',
      content: 'Partnerships, Media, Careers',
      email: 'hello@heyliving.club',
      cta: 'Contact →',
      className: 'md:col-span-1 row-span-1',
      bg: 'bg-white'
    }
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-[100px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`p-8 rounded-[20px] border border-border-subtle flex flex-col justify-between hover:shadow-xl hover:shadow-black/5 transition-all duration-300 group ${card.className} ${card.bg}`}
          >
            <div>
              <h3 className="text-[22px] font-semibold mb-2">{card.title}</h3>
              {card.subtitle && <p className="text-secondary-text font-medium mb-4">{card.subtitle}</p>}
              {card.description && <p className="text-secondary-text text-sm leading-relaxed mb-6">{card.description}</p>}
              {card.content && <p className="text-secondary-text text-sm leading-relaxed mb-4">{card.content}</p>}
              {card.extra && <p className="text-secondary-text text-xs mt-4 opacity-80">{card.extra}</p>}
              {card.email && <p className="text-primary-text font-medium mt-4">{card.email}</p>}
            </div>
            
            {card.cta && (
              <button 
                onClick={() => onNavigate(card.id === 'contact' ? 'contact' : 'products')}
                className="mt-8 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                {card.cta}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Philosophy = () => (
  <section className="py-[140px] px-6 text-center border-t border-border-subtle">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="max-w-[600px] mx-auto"
    >
      <h2 className="text-[32px] font-semibold mb-8">We build products people actually use.</h2>
      <div className="space-y-4 text-[18px] text-secondary-text">
        <p>No hype.</p>
        <p>No complexity.</p>
        <p>Just simple software designed for real life.</p>
      </div>
    </motion.div>
  </section>
);

const Footer = ({ onNavigate }: { onNavigate: (p: Page) => void }) => (
  <footer className="border-t border-border-subtle py-20 px-6">
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <h3 className="text-[20px] font-semibold mb-4">HeyLiving Club</h3>
        <p className="text-secondary-text text-sm max-w-[240px]">Building everyday living software.</p>
      </div>
      
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-6">Products</h4>
        <ul className="space-y-4 text-sm">
          <li><button onClick={() => onNavigate('products')} className="hover:text-secondary-text transition-colors">PlanNPlate</button></li>
          <li><button onClick={() => onNavigate('products')} className="hover:text-secondary-text transition-colors">Pawtchi</button></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-6">Company</h4>
        <ul className="space-y-4 text-sm">
          <li><button onClick={() => onNavigate('about')} className="hover:text-secondary-text transition-colors">About</button></li>
          <li><button onClick={() => onNavigate('contact')} className="hover:text-secondary-text transition-colors">Contact</button></li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-[1200px] mx-auto mt-20 pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-xs text-secondary-text">© {new Date().getFullYear()} HeyLiving Club</p>
      <div className="flex gap-6 text-xs text-secondary-text">
        <a href="#" className="hover:text-primary-text">Privacy</a>
        <a href="#" className="hover:text-primary-text">Terms</a>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ onNavigate }: { onNavigate: (p: Page) => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero onExplore={() => onNavigate('products')} />
    <BentoGrid onNavigate={onNavigate} />
    <Philosophy />
  </motion.div>
);

const ProductsPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-[140px] pb-[100px] px-6 max-w-[1200px] mx-auto"
  >
    <h1 className="text-[40px] md:text-[56px] font-semibold mb-6">Our Products</h1>
    <p className="text-[20px] text-secondary-text mb-20 max-w-[600px]">Focused tools built to simplify everyday decisions.</p>

    <div className="space-y-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-4 block">Meal Planning</span>
          <h2 className="text-[32px] font-semibold mb-4">PlanNPlate</h2>
          <p className="text-[18px] text-secondary-text mb-8">Meal planning without friction. PlanNPlate helps organize meals, import recipes and simplify grocery shopping.</p>
          <ul className="space-y-4 mb-10">
            {['Recipe import', 'Meal calendar', 'Grocery automation'].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-text" /> {f}
              </li>
            ))}
          </ul>
          <button className="bg-primary-text text-white px-8 py-4 rounded-full text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
            Visit PlanNPlate <ChevronRight size={16} />
          </button>
        </div>
        <div className="aspect-video bg-border-subtle rounded-[20px] flex items-center justify-center text-secondary-text text-sm italic">
          [PlanNPlate Interface Placeholder]
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="md:order-2">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-4 block">Pet Care</span>
          <h2 className="text-[32px] font-semibold mb-4">Pawtchi</h2>
          <p className="text-[18px] text-secondary-text mb-8">Better organization for better pet care. Pawtchi helps pet parents manage routines, health and daily care.</p>
          <ul className="space-y-4 mb-10">
            {['Routine tracking', 'Health logs', 'Care reminders'].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-text" /> {f}
              </li>
            ))}
          </ul>
          <button className="bg-primary-text text-white px-8 py-4 rounded-full text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
            Visit Pawtchi <ChevronRight size={16} />
          </button>
        </div>
        <div className="aspect-video bg-border-subtle rounded-[20px] flex items-center justify-center text-secondary-text text-sm italic md:order-1">
          [Pawtchi Interface Placeholder]
        </div>
      </div>
    </div>
  </motion.div>
);

const AboutPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-[140px] pb-[100px] px-6 max-w-[800px] mx-auto"
  >
    <h1 className="text-[40px] md:text-[56px] font-semibold mb-12">About HeyLiving Club</h1>
    <div className="space-y-8 text-[20px] text-secondary-text leading-relaxed">
      <p>HeyLiving Club is a consumer product studio focused on everyday living software.</p>
      <p>We believe small daily problems deserve thoughtful solutions. Our goal is to build simple tools that remove friction from daily life.</p>
    </div>

    <div className="mt-24 pt-24 border-t border-border-subtle">
      <h2 className="text-[32px] font-semibold mb-8">Our vision</h2>
      <div className="space-y-6 text-[18px] text-secondary-text">
        <p>To build the everyday living software ecosystem.</p>
        <p>Starting with food and pets. Expanding into more life utilities.</p>
      </div>
    </div>
  </motion.div>
);

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[140px] pb-[100px] px-6 max-w-[480px] mx-auto text-center"
    >
      <h1 className="text-[40px] font-semibold mb-4">Get in touch</h1>
      <p className="text-secondary-text mb-12">We'd love to hear from you. Send us a message below.</p>

      {submitted ? (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-12 bg-border-subtle/30 rounded-[20px]"
        >
          <h3 className="text-xl font-semibold mb-2">Message sent</h3>
          <p className="text-secondary-text">We'll get back to you shortly.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="mt-6 text-sm font-medium underline"
          >
            Send another
          </button>
        </motion.div>
      ) : (
        <form 
          className="space-y-4 text-left"
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        >
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-2 block">Name</label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-border-subtle focus:outline-none focus:border-primary-text transition-colors" placeholder="Your name" />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-2 block">Email</label>
            <input required type="email" className="w-full px-4 py-3 rounded-xl border border-border-subtle focus:outline-none focus:border-primary-text transition-colors" placeholder="hello@example.com" />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-secondary-text mb-2 block">Message</label>
            <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border border-border-subtle focus:outline-none focus:border-primary-text transition-colors resize-none" placeholder="How can we help?" />
          </div>
          <button type="submit" className="w-full bg-primary-text text-white py-4 rounded-xl font-medium hover:opacity-90 transition-opacity mt-4">
            Send message
          </button>
        </form>
      )}

      <div className="mt-16 pt-8 border-t border-border-subtle">
        <a href="mailto:hello@heyliving.club" className="text-primary-text font-medium flex items-center justify-center gap-2 hover:opacity-70 transition-opacity">
          <Mail size={18} /> hello@heyliving.club
        </a>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HomePage key="home" onNavigate={setCurrentPage} />}
          {currentPage === 'products' && <ProductsPage key="products" />}
          {currentPage === 'about' && <AboutPage key="about" />}
          {currentPage === 'contact' && <ContactPage key="contact" />}
        </AnimatePresence>
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
