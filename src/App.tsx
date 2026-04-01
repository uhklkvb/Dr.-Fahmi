import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Stethoscope, 
  HeartPulse, 
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { translations, Language } from './translations';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(prev => prev === 'fr' ? 'en' : 'fr');

  const NavItem = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <a 
      href={href} 
      className="text-sm font-medium hover:text-medical-blue transition-colors duration-200"
      onClick={() => setIsMenuOpen(false)}
    >
      {children}
    </a>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-medical-blue rounded-full flex items-center justify-center text-white">
              <Stethoscope size={20} />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">Dr. Fahmi Yassine</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavItem href="#home">{t.nav.home}</NavItem>
            <NavItem href="#approach">{t.nav.approach}</NavItem>
            <NavItem href="#about">{t.nav.about}</NavItem>
            <NavItem href="#contact">{t.nav.contact}</NavItem>
            <button 
              onClick={toggleLang}
              className="flex items-center gap-1 text-sm font-semibold bg-gray-100 px-3 py-1 rounded-full hover:bg-gray-200 transition-colors"
            >
              <Globe size={14} />
              {lang.toUpperCase()}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLang} className="p-2 bg-gray-100 rounded-full">
              <Globe size={18} />
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white shadow-xl py-8 px-6 flex flex-col gap-6 md:hidden"
            >
              <NavItem href="#home">{t.nav.home}</NavItem>
              <NavItem href="#approach">{t.nav.approach}</NavItem>
              <NavItem href="#about">{t.nav.about}</NavItem>
              <NavItem href="#contact">{t.nav.contact}</NavItem>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070" 
            alt="Medical office" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-medical-light via-medical-light/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-6xl md:text-8xl font-light leading-tight mb-6">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 font-serif italic">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-medical-blue text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 transition-all flex items-center gap-2 group">
                {t.hero.cta}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="#approach" className="px-8 py-4 rounded-full border border-medical-blue text-medical-blue font-medium hover:bg-medical-blue hover:text-white transition-all">
                {t.nav.approach}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl mb-6">{t.approach.title}</h2>
            <div className="w-20 h-1 bg-medical-blue mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 italic font-serif">
              {t.approach.description}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {t.approach.points.map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-8 rounded-3xl bg-medical-light hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-medical-blue mb-6 shadow-sm">
                  {index === 0 && <HeartPulse size={28} />}
                  {index === 1 && <Stethoscope size={28} />}
                  {index === 2 && <ShieldCheck size={28} />}
                </div>
                <h3 className="text-2xl mb-4">{point.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {point.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-medical-light">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=2070" 
                alt="Dr. Fahmi Yassine" 
                className="rounded-[40px] shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-medical-blue rounded-[40px] z-0"></div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl md:text-5xl mb-8">{t.about.title}</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8 font-serif italic">
              {t.about.text}
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-serif text-medical-blue mb-1">15+</div>
                <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold">Années d'expérience</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-medical-blue mb-1">5000+</div>
                <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold">Patients suivis</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-medical-blue rounded-[50px] p-12 md:p-20 text-white flex flex-col md:flex-row gap-16">
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-5xl mb-8 text-white">{t.contact.title}</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-sm opacity-60 uppercase tracking-widest mb-1">{t.contact.address}</div>
                    <div className="text-lg">123 Avenue de la Santé, 75000 Paris</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-sm opacity-60 uppercase tracking-widest mb-1">{t.contact.phone}</div>
                    <div className="text-lg">+33 1 23 45 67 89</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-sm opacity-60 uppercase tracking-widest mb-1">{t.contact.email}</div>
                    <div className="text-lg">contact@dr-yassine.fr</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm opacity-60">Nom</label>
                    <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm opacity-60">Prénom</label>
                    <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm opacity-60">Email</label>
                  <input type="email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm opacity-60">Message</label>
                  <textarea rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"></textarea>
                </div>
                <button className="w-full bg-white text-medical-blue font-bold py-4 rounded-xl hover:bg-opacity-90 transition-all">
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-medical-light border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-medical-blue rounded-full flex items-center justify-center text-white">
              <Stethoscope size={16} />
            </div>
            <span className="font-serif text-lg font-bold">Dr. Fahmi Yassine</span>
          </div>
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} Dr. Fahmi Yassine. Tous droits réservés.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-medical-blue transition-colors"><Globe size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-medical-blue transition-colors"><Phone size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-medical-blue transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
