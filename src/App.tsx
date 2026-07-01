import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Check, 
  CheckCircle2, 
  Award, 
  ShieldCheck, 
  Flame, 
  UtensilsCrossed, 
  Sparkles, 
  Clock, 
  Heart, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowRight,
  ThumbsUp,
  MessageSquare,
  Sparkle,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Gallery image definitions with titles, descriptions and categories
const GALLERY_IMAGES = [
  {
    id: 1,
    url: "https://i.ibb.co/svgNxrpQ/659214063-122160141272686190-3884890946533490882-n.jpg",
    title: "Szynka Staropolska",
    description: "Tradycyjnie wędzona dymem olchowym, niezwykle soczysta.",
    category: "Szynki",
    size: "large" // Featured size for masonry
  },
  {
    id: 2,
    url: "https://i.ibb.co/5xThX6yp/662636196-122160654134686190-4527163803756018010-n.jpg",
    title: "Kiełbasa Tradycyjna",
    description: "Krucha, doskonale doprawiona czosnkiem i majerankiem.",
    category: "Kiełbasy",
    size: "tall"
  },
  {
    id: 3,
    url: "https://i.ibb.co/B5DvnvWq/663279017-122160657980686190-6430513346861212311-n.jpg",
    title: "Karczek Wędzony",
    description: "Marmurkowaty karczek o głębokim dymnym aromacie.",
    category: "Szynki",
    size: "standard"
  },
  {
    id: 4,
    url: "https://i.ibb.co/DPPTHYrz/663140951-122160658028686190-9072309282361181339-n.jpg",
    title: "Kiełbasa Swojska",
    description: "Klasyka smaku, wędzona według starej receptury.",
    category: "Kiełbasy",
    size: "wide"
  },
  {
    id: 5,
    url: "https://i.ibb.co/p6Cyff2w/727408120-122166432890686190-1450210572346784126-n.jpg",
    title: "Schab Tradycyjny",
    description: "Dobry, domowy schab, delikatny i miękki w smaku.",
    category: "Szynki",
    size: "tall"
  },
  {
    id: 6,
    url: "https://i.ibb.co/wGd0S3d/726399976-122166432932686190-7044866849115144677-n.jpg",
    title: "Boczek z Kominem",
    description: "Wędzony w wysokiej temperaturze, kruchy i aromatyczny.",
    category: "Inne",
    size: "standard"
  },
  {
    id: 7,
    url: "https://i.ibb.co/WpySX0D8/727440962-122166432974686190-8638667038698793653-n.jpg",
    title: "Kabanosy Tradycyjne",
    description: "Cienkie, dobrze wysuszone kiełbaski z nutą kminku.",
    category: "Kiełbasy",
    size: "large"
  },
  {
    id: 8,
    url: "https://i.ibb.co/TBb6mS7W/726294956-122166433016686190-625955112158182085-n.jpg",
    title: "Pasztet Domowy",
    description: "Pieczony z dodatkiem naturalnych przypraw leśnych.",
    category: "Inne",
    size: "wide"
  },
  {
    id: 9,
    url: "https://i.ibb.co/YFYvMCT5/727408120-122166500690686190-5584866457879920265-n.jpg",
    title: "Polędwica Łososiowa",
    description: "Najdelikatniejszy element, lekko wędzony.",
    category: "Szynki",
    size: "standard"
  },
  {
    id: 10,
    url: "https://i.ibb.co/ZRPF3jbW/727572523-122166500732686190-3580768613652288696-n.jpg",
    title: "Kolekcja Wędzonek",
    description: "Nasza duma – zestaw tradycyjnych wyrobów wiejskich.",
    category: "Inne",
    size: "tall"
  },
  {
    id: 11,
    url: "https://i.ibb.co/KxC9rN7t/726200934-122166500774686190-1987188727922743597-n.jpg",
    title: "Kiełbasa Jałowcowa",
    description: "Z dodatkiem ziaren jałowca, naturalnie dojrzewająca.",
    category: "Kiełbasy",
    size: "standard"
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-brand-bg font-sans text-brand-text selection:bg-brand-accent selection:text-white overflow-x-hidden">

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-cream transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <a href="#" className="flex flex-col items-start group">
              <span className="font-display text-2xl font-bold tracking-tight text-brand-primary group-hover:text-brand-secondary transition-colors leading-none flex items-center gap-2">
                SWOJSKIE WYROBY
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#o-marce" className="text-sm font-medium tracking-wide text-brand-primary hover:text-brand-accent transition-colors">
                O marce
              </a>
              <a href="#oferta" className="text-sm font-medium tracking-wide text-brand-primary hover:text-brand-accent transition-colors">
                Oferta
              </a>
              <a href="#galeria" className="text-sm font-medium tracking-wide text-brand-primary hover:text-brand-accent transition-colors">
                Kolekcja wyrobów
              </a>
              <a href="#jakosc" className="text-sm font-medium tracking-wide text-brand-primary hover:text-brand-accent transition-colors">
                Standard jakości
              </a>
              <a href="#dlaczego-my" className="text-sm font-medium tracking-wide text-brand-primary hover:text-brand-accent transition-colors">
                Dlaczego my
              </a>
              <a href="#kontakt" className="text-sm font-medium tracking-wide text-brand-primary hover:text-brand-accent transition-colors">
                Kontakt
              </a>
            </nav>

            {/* Header Actions */}
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61570585701091" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 text-brand-secondary hover:text-brand-accent transition-colors rounded-full hover:bg-brand-bg"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="tel:+447446889649" 
                className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white px-5 py-2.5 rounded-sm font-medium text-sm transition-all shadow-sm tracking-wide"
              >
                <Phone className="w-4 h-4 text-brand-accent" />
                <span>Zadzwoń</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center gap-3">
              <a 
                href="tel:+447446889649" 
                className="p-2 bg-brand-bg text-brand-primary rounded-full hover:text-brand-accent transition-colors sm:hidden"
                aria-label="Zadzwoń bezpośrednio"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-brand-primary hover:text-brand-accent transition-colors focus:outline-none"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white border-t border-brand-cream overflow-hidden shadow-lg"
            >
              <div className="px-4 pt-4 pb-6 space-y-3">
                <a 
                  href="#o-marce" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-bg hover:text-brand-accent transition-all"
                >
                  O marce
                </a>
                <a 
                  href="#oferta" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-bg hover:text-brand-accent transition-all"
                >
                  Oferta
                </a>
                <a 
                  href="#galeria" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-bg hover:text-brand-accent transition-all"
                >
                  Kolekcja wyrobów
                </a>
                <a 
                  href="#jakosc" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-bg hover:text-brand-accent transition-all"
                >
                  Standard jakości
                </a>
                <a 
                  href="#dlaczego-my" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-bg hover:text-brand-accent transition-all"
                >
                  Dlaczego my
                </a>
                <a 
                  href="#kontakt" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-bg hover:text-brand-accent transition-all"
                >
                  Kontakt
                </a>
                
                <div className="pt-4 border-t border-brand-cream flex flex-col gap-3">
                  <a 
                    href="tel:+447446889649"
                    className="flex items-center justify-center gap-2 w-full bg-brand-primary text-white py-3 rounded-md font-medium text-center hover:bg-brand-secondary transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-accent" />
                    Zadzwoń: +44 7446 889649
                  </a>
                  <a 
                    href="https://www.facebook.com/profile.php?id=61570585701091"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full border border-brand-secondary text-brand-primary py-3 rounded-md font-medium text-center hover:bg-brand-bg transition-colors"
                  >
                    <Facebook className="w-4 h-4 text-brand-accent" />
                    Odwiedź nasz Facebook
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* SECTION 1 - HERO */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center bg-brand-primary overflow-hidden py-16 lg:py-24">
        {/* Dynamic Abstract Background Overlay */}
        <div className="absolute inset-0 bg-radial-[circle_at_70%_20%] from-brand-secondary/35 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/95 to-brand-primary/60" />
        
        {/* Abstract background subtle texture grids */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#b58b57_1px,transparent_1px),linear-gradient(to_bottom,#b58b57_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Text Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Location Badge */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-brand-secondary/50 border border-brand-accent/30 text-brand-cream px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-8"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                <span>Nottingham • Wielka Brytania</span>
              </motion.div>

              {/* Heading */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
              >
                Tradycyjne Polskie <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-cream/90">
                  Wyroby Mięsne
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-brand-cream/80 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mb-10"
              >
                Wędzone szynki, kiełbasy i wyroby mięsne przygotowywane z dbałością o smak, jakość i tradycję. Tworzymy dla Polonii w Wielkiej Brytanii, łącząc sprawdzone przepisy z najwyższą dbałością o jakość.
              </motion.p>

              {/* Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              >
                <a 
                  href="tel:+447446889649" 
                  className="inline-flex items-center justify-center gap-3 bg-brand-accent hover:bg-brand-accent/90 text-brand-primary font-bold px-8 py-4 rounded-sm transition-all hover:scale-[1.02] shadow-lg shadow-brand-accent/15 tracking-wide text-base"
                >
                  <Phone className="w-5 h-5 text-brand-primary" />
                  <span>Zadzwoń teraz</span>
                </a>
                
                <a 
                  href="#kontakt" 
                  className="inline-flex items-center justify-center gap-2 border border-brand-cream/40 hover:border-brand-accent bg-transparent hover:bg-white/5 text-white font-medium px-8 py-4 rounded-sm transition-all tracking-wide text-base"
                >
                  <span>Skontaktuj się</span>
                  <ArrowRight className="w-4 h-4 text-brand-accent" />
                </a>
              </motion.div>

            </div>

            {/* Right Column Visual Collage */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative grid grid-cols-12 gap-4 items-center"
              >
                {/* Main featured image circle/square with thin gold trim */}
                <div className="col-span-8 relative group rounded-md overflow-hidden border-2 border-brand-accent/45 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 to-transparent z-10" />
                  <img 
                    src="https://i.ibb.co/svgNxrpQ/659214063-122160141272686190-3884890946533490882-n.jpg" 
                    alt="Swojskie wędliny tradycyjne" 
                    referrerPolicy="no-referrer"
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-[10px] tracking-wider text-brand-accent font-bold uppercase">Tradycyjny smak</span>
                    <h3 className="text-white text-lg font-bold font-display">Szynka Staropolska</h3>
                  </div>
                </div>

                {/* Second floating image */}
                <div className="col-span-4 flex flex-col gap-4">
                  <div className="relative group rounded-md overflow-hidden border border-brand-accent/20 shadow-xl">
                    <img 
                      src="https://i.ibb.co/5xThX6yp/662636196-122160654134686190-4527163803756018010-n.jpg" 
                      alt="Kiełbasa wiejska" 
                      referrerPolicy="no-referrer"
                      className="w-full h-36 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative group rounded-md overflow-hidden border border-brand-accent/20 shadow-xl">
                    <img 
                      src="https://i.ibb.co/B5DvnvWq/663279017-122160657980686190-6430513346861212311-n.jpg" 
                      alt="Schab wędzony" 
                      referrerPolicy="no-referrer"
                      className="w-full h-36 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-6 -left-6 w-12 h-12 border-t-2 border-l-2 border-brand-accent opacity-50 hidden sm:block" />
                <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-2 border-r-2 border-brand-accent opacity-50 hidden sm:block" />
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2 - O MARCE */}
      <section id="o-marce" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Left Side with background accent element */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-brand-cream/40 rounded-sm -rotate-3 scale-102 pointer-events-none" />
              <div className="relative rounded-sm overflow-hidden border-4 border-brand-bg shadow-xl">
                <img 
                  src="https://i.ibb.co/DPPTHYrz/663140951-122160658028686190-9072309282361181339-n.jpg" 
                  alt="Tradycyjny proces" 
                  referrerPolicy="no-referrer"
                  className="w-full h-[450px] object-cover"
                />
              </div>
            </div>

            {/* Text Right Side Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3">Z miłości do tradycji</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight mb-6">
                Smak, który pozostaje w pamięci
              </h2>
              
              <div className="w-16 h-1 bg-brand-accent mb-8" />

              <div className="space-y-6 text-brand-text/90 font-light leading-relaxed">
                <p className="text-lg font-normal text-brand-secondary">
                  Wierzymy, że prawdziwe wędliny nie powstają w wielkich fabrykach, lecz w małych, rodzinnych wędzarniach, gdzie każdy wyrób przechodzi przez ręce doświadczonej osoby. 
                </p>
                <p>
                  Nasza marka powstała w Nottingham z myślą o Polakach mieszkających w Wielkiej Brytanii, którzy tęsknią za autentycznym, głębokim smakiem tradycyjnego wędliniarstwa. Nie idziemy na skróty. Nasze szynki, schaby i kiełbasy peklowane są według klasycznych metod – wyłącznie w naturalnych solankach z kompozycją aromatycznych ziół, a następnie wędzone prawdziwym dymem z drewna bukowego i olchowego.
                </p>
                <p>
                  To dlatego nasze wyroby charakteryzują się tak niezwykłą soczystością, naturalnym, pięknym kolorem i zapachem, którego nie sposób pomylić z masową produkcją. Wybierając <strong>Swojskie Wyroby</strong>, stawiasz na najwyższą jakość, wieloletnie doświadczenie i pełne bezpieczeństwo jedzenia.
                </p>
              </div>

              {/* Trust Indicators Icons Row */}
              <div className="grid grid-cols-2 gap-6 pt-10 mt-10 border-t border-brand-cream">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center">
                    <Check className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-primary text-sm">Tradycyjne receptury</h4>
                    <p className="text-xs text-brand-secondary mt-1">Sprawdzone metody, bez kompromisów.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center">
                    <Check className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-primary text-sm">Czysty skład</h4>
                    <p className="text-xs text-brand-secondary mt-1">Tylko mięso, sól i naturalne przyprawy.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3 - NASZA OFERTA */}
      <section id="oferta" className="py-24 bg-brand-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Nasze wyroby</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight mb-4">
              Smak Tradycyjnych Wyrobów
            </h2>
            <div className="w-12 h-1 bg-brand-accent mx-auto mb-6" />
            <p className="text-brand-secondary font-light text-base sm:text-lg">
              Nasze wyroby powstają według tradycyjnych przepisów, z użyciem dobrego jakościowo mięsa i wyłącznie naturalnych przypraw. Poznaj nasze domowe wyroby.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm border border-brand-cream/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-brand-cream rounded-sm flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary mb-3">Wędzone szynki</h3>
                <p className="text-brand-secondary/95 font-light text-sm leading-relaxed mb-6">
                  Szynki z okiem, tradycyjnie peklowane, niesamowicie soczyste i pachnące naturalnym dymem. Każda sztuka jest ręcznie wiązana przed wędzeniem.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent mt-auto">
                <span>Tradycyjny smak</span>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm border border-brand-cream/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-brand-cream rounded-sm flex items-center justify-center mb-6">
                  <Flame className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary mb-3">Kiełbasy tradycyjne</h3>
                <p className="text-brand-secondary/95 font-light text-sm leading-relaxed mb-6">
                  Klasyczne polskie kiełbasy wędzone, pieczone, kruche i doskonale doprawione. Od kiełbasy swojskiej, po jałowcową i kabanosy.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent mt-auto">
                <span>Dym i przyprawy</span>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm border border-brand-cream/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-brand-cream rounded-sm flex items-center justify-center mb-6">
                  <UtensilsCrossed className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary mb-3">Wyroby mięsne</h3>
                <p className="text-brand-secondary/95 font-light text-sm leading-relaxed mb-6">
                  Doskonałe wędzone boczki, polędwiczki, delikatne schaby i pasztety pieczone według sprawdzonych, wielopokoleniowych receptur.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent mt-auto">
                <span>Tradycyjna kuchnia</span>
              </div>
            </motion.div>

            {/* Card 4 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm border border-brand-cream/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-brand-cream rounded-sm flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary mb-3">Wyjątkowe wyroby</h3>
                <p className="text-brand-secondary/95 font-light text-sm leading-relaxed mb-6">
                  Wyjątkowe kiełbasy suszone oraz wyroby na specjalne okazje, przygotowywane z najlepszych i najsmaczniejszych części mięsa.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent mt-auto">
                <span>Świetny smak</span>
              </div>
            </motion.div>

            {/* Card 5 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm border border-brand-cream/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-brand-cream rounded-sm flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary mb-3">Naturalne przyprawy</h3>
                <p className="text-brand-secondary/95 font-light text-sm leading-relaxed mb-6">
                  Używamy tylko czystych, naturalnych przypraw: świeżo mielony czarny pieprz, polski czosnek, aromatyczny majeranek, jałowiec i kolendra.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent mt-auto">
                <span>Czysty skład</span>
              </div>
            </motion.div>

            {/* Card 6 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm border border-brand-cream/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-brand-cream rounded-sm flex items-center justify-center mb-6">
                  <Clock className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary mb-3">Staranne receptury</h3>
                <p className="text-brand-secondary/95 font-light text-sm leading-relaxed mb-6">
                  Każdy etap produkcji opiera się na cierpliwości. Długie peklowanie w chłodzie i powolne wędzenie gwarantują nieskazitelną trwałość i smak.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent mt-auto">
                <span>Czas i cierpliwość</span>
              </div>
            </motion.div>

          </div>

          {/* Quick CTA banner */}
          <div className="mt-16 text-center bg-white border border-brand-cream p-8 rounded-sm max-w-4xl mx-auto shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left">
              <h4 className="font-display font-bold text-lg text-brand-primary">Szukasz wyrobów na specjalne zamówienie?</h4>
              <p className="text-xs text-brand-secondary mt-1">Przygotowujemy również zestawy świąteczne, okolicznościowe oraz dedykowane zamówienia.</p>
            </div>
            <a 
              href="#kontakt" 
              className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
            >
              <span>Skonsultuj zamówienie</span>
              <ArrowRight className="w-4 h-4 text-brand-accent" />
            </a>
          </div>

        </div>
      </section>

      {/* SECTION 4 - GALERIA PRODUKTÓW (MAIN ELEMENT) */}
      <section id="galeria" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Galeria wyrobów</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight mb-4">
                Zdjęcia Naszych Wyrobów
              </h2>
              <p className="text-brand-secondary font-light text-base leading-relaxed">
                Każde zdjęcie przedstawia autentyczne wyroby powstałe w naszej wędzarni. Bez retuszu, bez filtrów – tak wygląda prawdziwa, tradycyjna jakość. Kliknij zdjęcie, aby je powiększyć.
              </p>
            </div>
          </div>

          {/* Gallery Layout with Original Proportions */}
          <motion.div 
            layout
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {GALLERY_IMAGES.map((img, index) => {
                return (
                  <motion.div
                    key={img.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="break-inside-avoid mb-6 relative group overflow-hidden rounded-sm bg-brand-bg border border-brand-cream/40 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
                    onClick={() => setLightboxIndex(index)}
                  >
                    {/* Image in original proportions */}
                    <div className="relative w-full h-auto overflow-hidden">
                      <img
                        src={img.url}
                        alt={img.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      
                      {/* Subtle hover overlay with zoom-in icon */}
                      <div className="absolute inset-0 bg-brand-primary/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center justify-center gap-2">
                        <div className="bg-brand-primary/80 text-brand-accent p-3 rounded-full scale-90 group-hover:scale-100 transition-transform duration-300">
                          <Maximize2 className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                          Powiększ
                        </span>
                      </div>

                      {/* Corner subtle line accents */}
                      <div className="absolute top-4 left-4 right-4 bottom-4 border border-white/0 group-hover:border-white/10 transition-colors duration-300 pointer-events-none z-10" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-primary/98 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all focus:outline-none"
              aria-label="Zamknij podgląd"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Nav Left */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev === null || prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
              }}
              className="absolute left-4 p-3 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all hidden sm:block focus:outline-none"
              aria-label="Poprzednie"
            >
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>

            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="max-w-4xl w-full bg-brand-primary border border-brand-secondary/40 rounded-sm overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-12">
                
                {/* Image Section */}
                <div className="md:col-span-8 bg-black/40 flex items-center justify-center min-h-[300px] max-h-[70vh]">
                  <img
                    src={GALLERY_IMAGES[lightboxIndex].url}
                    alt={GALLERY_IMAGES[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain max-h-[70vh]"
                  />
                </div>

                {/* Details Section */}
                <div className="md:col-span-4 p-8 flex flex-col justify-between bg-brand-primary text-white border-t md:border-t-0 md:border-l border-brand-secondary/30">
                  <div>
                    <span className="text-[10px] tracking-widest text-brand-accent font-bold uppercase block mb-2">
                      {GALLERY_IMAGES[lightboxIndex].category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mb-4">
                      {GALLERY_IMAGES[lightboxIndex].title}
                    </h3>
                    <div className="w-10 h-0.5 bg-brand-accent mb-6" />
                    <p className="text-brand-cream/80 text-sm font-light leading-relaxed">
                      {GALLERY_IMAGES[lightboxIndex].description}
                    </p>
                  </div>

                  <div className="pt-8 border-t border-brand-secondary/40 mt-8 flex flex-col gap-4">
                    <div className="text-xs text-brand-cream/60">
                      Zainteresowany tym wyrobem? Skontaktuj się z nami bezpośrednio, podając nazwę produktu.
                    </div>
                    
                    <a
                      href={`tel:+447446889649`}
                      className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent/90 text-brand-primary text-sm font-bold py-3 px-4 rounded-sm transition-colors"
                    >
                      <Phone className="w-4 h-4 text-brand-primary" />
                      <span>Zadzwoń teraz</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Nav Right */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev === null || prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
              }}
              className="absolute right-4 p-3 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all hidden sm:block focus:outline-none"
              aria-label="Następne"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 5 - JAKOŚĆ PRODUKTÓW */}
      <section id="jakosc" className="py-24 bg-brand-primary text-white relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-secondary/15 pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-accent/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Info Card */}
            <div className="lg:col-span-5 bg-brand-secondary/30 border border-brand-secondary/60 p-8 sm:p-10 rounded-sm">
              <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Nasze zasady</span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white mb-6">
                Gwarancja Najwyższej Jakości
              </h2>
              <p className="text-brand-cream/80 font-light text-sm leading-relaxed mb-8">
                Jako rzetelny producent, kładziemy ogromny nacisk na zachowanie czystości i odpowiedniej temperatury na każdym etapie. Każdy wyrób powstaje ze szczególną dbałością o smak i świeżość.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/25 flex items-center justify-center text-brand-accent mt-0.5">
                    <span className="text-xs font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cream">Najwyższy Standard Higieny</h4>
                    <p className="text-xs text-brand-cream/60 mt-0.5">Zintegrowane standardy czystości na każdym etapie rozbioru i pakowania.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/25 flex items-center justify-center text-brand-accent mt-0.5">
                    <span className="text-xs font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cream">Naturalne Drewno Liściaste</h4>
                    <p className="text-xs text-brand-cream/60 mt-0.5">Dym pozyskiwany wyłącznie ze specjalnie sezonowanego drewna olchowo-bukowego.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/25 flex items-center justify-center text-brand-accent mt-0.5">
                    <span className="text-xs font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cream">Pakowanie Próżniowe (Vacuum)</h4>
                    <p className="text-xs text-brand-cream/60 mt-0.5">Gwarancja zachowania świeżości, soczystości i aromatu podczas transportu.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Checklist */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Bezkompromisowe kryteria</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-8">
                Jak dbamy o perfekcję Twoich wędlin?
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-8">
                
                {/* Point 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-cream text-base">Starannie dobrane mięso</h4>
                    <p className="text-xs text-brand-cream/70 mt-1.5 leading-relaxed">
                      Współpracujemy wyłącznie z zaufanymi hodowcami i sprawdzonymi dostawcami. Każdy element jest ręcznie klasyfikowany.
                    </p>
                  </div>
                </div>

                {/* Point 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-cream text-base">Tradycyjne receptury</h4>
                    <p className="text-xs text-brand-cream/70 mt-1.5 leading-relaxed">
                      Wierność starej polskiej szkole masarskiej. Nie używamy gotowych mieszanek przyprawowych ani wypełniaczy.
                    </p>
                  </div>
                </div>

                {/* Point 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-cream text-base">Naturalny smak</h4>
                    <p className="text-xs text-brand-cream/70 mt-1.5 leading-relaxed">
                      Smak rodzi się z czasu, dymu i precyzyjnego doprawienia. Eliminujemy zbędne konserwanty, dając Ci to, co najczystsze.
                    </p>
                  </div>
                </div>

                {/* Point 4 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-cream text-base">Kontrola jakości</h4>
                    <p className="text-xs text-brand-cream/70 mt-1.5 leading-relaxed">
                      Każdy etap – od rozbioru, przez peklowanie, osadzanie, wędzenie i studzenie – podlega ścisłemu nadzorowi.
                    </p>
                  </div>
                </div>

                {/* Point 5 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-cream text-base">Dbałość o każdy detal</h4>
                    <p className="text-xs text-brand-cream/70 mt-1.5 leading-relaxed">
                      Ręcznie wiązane sznurki, precyzyjnie kontrolowane temperatury dymu i precyzja cięcia – to nasz podpis.
                    </p>
                  </div>
                </div>

                {/* Point 6 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-cream text-base">Produkcja z pasją</h4>
                    <p className="text-xs text-brand-cream/70 mt-1.5 leading-relaxed">
                      Dla nas wędliniarstwo to przede wszystkim pasja i tradycja, którą chcemy pielęgnować każdego dnia.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6 - DLACZEGO KLIENCI NAS WYBIERAJĄ */}
      <section id="dlaczego-my" className="py-24 bg-brand-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Proste zasady</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight mb-4">
              Dlaczego warto nam zaufać?
            </h2>
            <div className="w-12 h-1 bg-brand-accent mx-auto mb-6" />
            <p className="text-brand-secondary font-light text-base">
              Dlaczego Swojskie Wyroby zdobyły zaufanie setek rodaków w Nottingham i na terenie całego UK? Ponieważ robimy wędliny tak, jak dla własnej rodziny.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Jakość */}
            <div className="bg-white p-8 rounded-sm border border-brand-cream/50 shadow-sm relative group hover:border-brand-accent/40 transition-colors">
              <span className="absolute top-6 right-6 text-brand-cream font-display text-4xl font-bold group-hover:text-brand-accent/25 transition-colors">01</span>
              <h3 className="font-display font-bold text-lg text-brand-primary mb-3">Bezkompromisowa Jakość</h3>
              <p className="text-xs text-brand-secondary/90 leading-relaxed font-light">
                Do produkcji wybieramy tylko najlepsze części mięsa, dokładnie oczyszczone ze ścięgien i nadmiaru tłuszczu. Dbamy o stałą, świetną jakość.
              </p>
            </div>

            {/* Card 2: Smak */}
            <div className="bg-white p-8 rounded-sm border border-brand-cream/50 shadow-sm relative group hover:border-brand-accent/40 transition-colors">
              <span className="absolute top-6 right-6 text-brand-cream font-display text-4xl font-bold group-hover:text-brand-accent/25 transition-colors">02</span>
              <h3 className="font-display font-bold text-lg text-brand-primary mb-3">Autentyczny Polski Smak</h3>
              <p className="text-xs text-brand-secondary/90 leading-relaxed font-light">
                Nasze wyroby pachną domem, dzieciństwem i rodzinnym stołem. To zasługa wierności dawnym metodom, bez stosowania chemicznych ulepszaczy.
              </p>
            </div>

            {/* Card 3: Doświadczenie */}
            <div className="bg-white p-8 rounded-sm border border-brand-cream/50 shadow-sm relative group hover:border-brand-accent/40 transition-colors">
              <span className="absolute top-6 right-6 text-brand-cream font-display text-4xl font-bold group-hover:text-brand-accent/25 transition-colors">03</span>
              <h3 className="font-display font-bold text-lg text-brand-primary mb-3">Wieloletnie Doświadczenie</h3>
              <p className="text-xs text-brand-secondary/90 leading-relaxed font-light">
                Pracę masarską znamy od podszewki. Znamy sekrety temperatury wędzenia, wilgotności powietrza oraz naturalnego konserwowania solą.
              </p>
            </div>

            {/* Card 4: Zaufanie */}
            <div className="bg-white p-8 rounded-sm border border-brand-cream/50 shadow-sm relative group hover:border-brand-accent/40 transition-colors">
              <span className="absolute top-6 right-6 text-brand-cream font-display text-4xl font-bold group-hover:text-brand-accent/25 transition-colors">04</span>
              <h3 className="font-display font-bold text-lg text-brand-primary mb-3">Zaufanie Polonii</h3>
              <p className="text-xs text-brand-secondary/90 leading-relaxed font-light">
                Zyskaliśmy miano godnego polecenia partnera na świąteczne stoły, wesela oraz codzienne posiłki Polaków w Nottingham i okolicach.
              </p>
            </div>

            {/* Card 5: Tradycja */}
            <div className="bg-white p-8 rounded-sm border border-brand-cream/50 shadow-sm relative group hover:border-brand-accent/40 transition-colors">
              <span className="absolute top-6 right-6 text-brand-cream font-display text-4xl font-bold group-hover:text-brand-accent/25 transition-colors">05</span>
              <h3 className="font-display font-bold text-lg text-brand-primary mb-3">Niezłomna Tradycja</h3>
              <p className="text-xs text-brand-secondary/90 leading-relaxed font-light">
                Opieramy się przemysłowym trendom nasączania mięsa wodą i chemią. Nasze wyroby podczas wysychania stają się smaczniejsze i trwalsze.
              </p>
            </div>

            {/* Card 6: Świeżość */}
            <div className="bg-white p-8 rounded-sm border border-brand-cream/50 shadow-sm relative group hover:border-brand-accent/40 transition-colors">
              <span className="absolute top-6 right-6 text-brand-cream font-display text-4xl font-bold group-hover:text-brand-accent/25 transition-colors">06</span>
              <h3 className="font-display font-bold text-lg text-brand-primary mb-3">Maksymalna Świeżość</h3>
              <p className="text-xs text-brand-secondary/90 leading-relaxed font-light">
                Nie magazynujemy produktów miesiącami. Zamówione wyroby trafiają do klientów tuż po wystudzeniu i zapakowaniu próżniowym.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7 - OBSŁUGA KLIENTA */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Twoja satysfakcja</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight mb-6">
                Najwyższe Standardy Obsługi
              </h2>
              <div className="w-16 h-1 bg-brand-accent mb-8" />
              <p className="text-brand-secondary font-light text-base leading-relaxed mb-6">
                Zakup wędlin rzemieślniczych powinien być doświadczeniem tak samo satysfakcjonującym, jak ich spożywanie. Dlatego w Swojskich Wyrobach kładziemy ogromny nacisk na profesjonalizm, kulturę i najwyższą dbałość o klienta.
              </p>
              <p className="text-brand-secondary font-light text-base leading-relaxed mb-8">
                Wiemy, jak ważne są rodzinne święta, uroczystości czy po prostu pyszne śniadanie z najbliższymi. Gwarantujemy, że dołożymy wszelkich starań, by Twoje zamówienie dotarło perfekcyjnie świeże i dokładnie na czas.
              </p>

              {/* Call out info */}
              <div className="bg-brand-bg border-l-4 border-brand-accent p-6 rounded-sm">
                <p className="text-xs text-brand-primary font-bold italic leading-relaxed">
                  "Indywidualne podejście to dla nas nie tylko pusty slogan marketingowy. Rozumiemy potrzeby naszych klientów – zarówno tych zamawiających na domowe potrzeby, jak i organizujących przyjęcia okolicznościowe."
                </p>
              </div>
            </div>

            {/* Right Standard Cards */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Card 1 */}
              <div className="flex gap-5 bg-brand-bg p-6 rounded-sm border border-brand-cream/60">
                <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-brand-primary text-brand-accent flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-brand-primary">Szybki kontakt i doradztwo</h3>
                  <p className="text-xs text-brand-secondary/95 mt-1.5 leading-relaxed font-light">
                    Odpisujemy na zapytania przez Facebooka w kilkanaście minut. Jesteśmy pod telefonem, by pomóc Ci wybrać odpowiednie wędliny i oszacować odpowiednie ilości na Twoje potrzeby.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex gap-5 bg-brand-bg p-6 rounded-sm border border-brand-cream/60">
                <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-brand-primary text-brand-accent flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-brand-primary">Indywidualne podejście</h3>
                  <p className="text-xs text-brand-secondary/95 mt-1.5 leading-relaxed font-light">
                    Masz specyficzne wymagania dotyczące przyprawienia lub potrzebujesz nietypowego rozbioru? Powiedz nam o tym. Jako lokalny producent dostosujemy wyroby pod Twoje kubki smakowe.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex gap-5 bg-brand-bg p-6 rounded-sm border border-brand-cream/60">
                <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-brand-primary text-brand-accent flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-brand-primary">Wysoka jakość obsługi zamówień</h3>
                  <p className="text-xs text-brand-secondary/95 mt-1.5 leading-relaxed font-light">
                    Wszystkie wyroby pakujemy hermetycznie tuż po wystudzeniu. Zapewnia to 100% czystości, chroni produkt w transporcie i pozwala zachować aromat wędzarniczego dymu na dłużej.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 8 & 9 - KONTAKT & CTA GRID CONTAINER */}
      <section id="kontakt" className="py-24 bg-brand-bg relative border-t border-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Contact Info Column */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <div>
                <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-3 block">Zapraszamy do kontaktu</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight mb-6">
                  Porozmawiajmy o Dobrym Smaku
                </h2>
                <p className="text-brand-secondary font-light text-sm leading-relaxed">
                  Masz pytania dotyczące asortymentu? Chcesz złożyć zamówienie na wędzonki, szynki lub kiełbasy z odbiorem w Nottingham? Skontaktuj się z nami telefonicznie, mailowo lub przez nasz profil na Facebooku.
                </p>
              </div>

              {/* Decorative Location map placeholder / Delivery area card */}
              <div className="bg-white border border-brand-cream p-6 rounded-sm shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-cream/30 rounded-full blur-2xl" />
                <div className="flex gap-4 items-start relative z-10">
                  <div className="w-10 h-10 rounded-sm bg-brand-primary text-brand-accent flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary">Obszar dostaw</h4>
                    <p className="text-[11px] text-brand-secondary mt-1.5 leading-relaxed">
                      Odbiór osobisty w Nottingham. Oferujemy możliwość bezpiecznej wysyłki naszych wędlin na terenie całej Wielkiej Brytanii w specjalnych chłodniczych opakowaniach, gwarantujących świeżość.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Details Column */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 sm:p-10 rounded-sm border border-brand-cream/80 shadow-md space-y-8">
                <h3 className="font-display font-bold text-xl text-brand-primary border-b border-brand-cream pb-4">Dane Kontaktowe</h3>

                <div className="space-y-6">
                  {/* Telefon */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-accent flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-brand-secondary block">Zadzwoń bezpośrednio</span>
                      <a href="tel:+447446889649" className="text-lg font-bold text-brand-primary hover:text-brand-accent transition-colors">
                        +44 7446 889649
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-accent flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-brand-secondary block">Napisz e-mail</span>
                      <a href="mailto:ttomik2b@gmail.com" className="text-base font-medium text-brand-primary hover:text-brand-accent transition-colors break-all">
                        ttomik2b@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Facebook */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-accent flex-shrink-0">
                      <Facebook className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-brand-secondary block">Dołącz do nas na Facebooku</span>
                      <a 
                        href="https://www.facebook.com/profile.php?id=61570585701091" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors flex items-center gap-1 mt-1"
                      >
                        Swojskie Wyroby Nottingham <ArrowRight className="w-4 h-4 text-brand-accent" />
                      </a>
                    </div>
                  </div>

                  {/* Lokalizacja */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-accent flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-brand-secondary block">Siedziba i odbiór</span>
                      <p className="text-sm font-medium text-brand-primary">
                        Nottingham, Wielka Brytania
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 9 - CTA BANNER */}
      <section className="bg-brand-primary text-white py-24 relative overflow-hidden">
        {/* Subtle decorative lights */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary/40 via-transparent to-brand-accent/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full opacity-5 pointer-events-none">
          <div className="w-full h-full border border-brand-accent/30 rounded-full scale-110" />
        </div>

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold tracking-[0.25em] text-brand-accent uppercase mb-4 block">Zaufaj tradycyjnej pasji</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Postaw na sprawdzoną jakość
          </h2>
          <p className="text-brand-cream/80 text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
            Skontaktuj się z nami bezpośrednio i poznaj smak tradycyjnych wyrobów przygotowywanych z pasją. Zawsze świeże, niesamowicie aromatyczne, prosto z Nottingham.
          </p>

          <div className="flex flex-col items-center gap-6">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-cream/60">Zadzwoń bezpośrednio do nas</span>
            
            {/* Clickable Big Phone CTA */}
            <a 
              href="tel:+447446889649" 
              className="inline-flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-brand-accent/30 px-8 py-5 rounded-sm hover:scale-[1.02] transition-all group"
            >
              <div className="w-12 h-12 bg-brand-accent text-brand-primary rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 fill-brand-primary text-brand-primary" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold tracking-wider text-brand-accent uppercase block leading-none mb-1">Główna linia kontaktu</span>
                <span className="text-2xl sm:text-3xl font-bold font-display text-white tracking-wide">
                  +44 7446 889649
                </span>
              </div>
            </a>

            {/* Sub-CTA links */}
            <div className="flex flex-wrap justify-center items-center gap-6 mt-6 text-xs text-brand-cream/70 font-light">
              <a href="mailto:ttomik2b@gmail.com" className="hover:text-brand-accent transition-colors flex items-center gap-1">
                <Mail className="w-4 h-4 text-brand-accent" /> ttomik2b@gmail.com
              </a>
              <span className="text-brand-secondary hidden sm:inline">•</span>
              <a 
                href="https://www.facebook.com/profile.php?id=61570585701091" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-brand-accent transition-colors flex items-center gap-1"
              >
                <Facebook className="w-4 h-4 text-brand-accent" /> Swojskie Wyroby na Facebooku
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-primary text-brand-cream/80 py-16 border-t border-brand-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Column 1: Brand Info */}
            <div>
              <a href="#" className="flex flex-col items-start mb-6">
                <span className="font-display text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  SWOJSKIE WYROBY
                </span>
              </a>
              <p className="text-xs font-light leading-relaxed text-brand-cream/60 max-w-sm">
                Wyrób domowych, smacznych wędlin, szynki i tradycyjnej kiełbasy na terenie Nottingham, Wielka Brytania. Smak, który przypomina rodzinny dom.
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-6">
                Menu Nawigacyjne
              </h4>
              <ul className="space-y-3 text-xs font-light">
                <li>
                  <a href="#o-marce" className="hover:text-brand-accent transition-colors">O marce</a>
                </li>
                <li>
                  <a href="#oferta" className="hover:text-brand-accent transition-colors">Nasza Oferta</a>
                </li>
                <li>
                  <a href="#galeria" className="hover:text-brand-accent transition-colors">Kolekcja Wyrobów</a>
                </li>
                <li>
                  <a href="#jakosc" className="hover:text-brand-accent transition-colors">Standardy Jakości</a>
                </li>
                <li>
                  <a href="#dlaczego-my" className="hover:text-brand-accent transition-colors">Dlaczego My</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact details */}
            <div>
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-6">
                Dane Kontaktowe
              </h4>
              <ul className="space-y-4 text-xs font-light">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Nottingham, Wielka Brytania</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <a href="tel:+447446889649" className="hover:text-brand-accent transition-colors">+44 7446 889649</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <a href="mailto:ttomik2b@gmail.com" className="hover:text-brand-accent transition-colors break-all">ttomik2b@gmail.com</a>
                </li>
              </ul>
            </div>

            {/* Column 4: Facebook link */}
            <div>
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-6">
                Social Media
              </h4>
              <p className="text-xs font-light leading-relaxed text-brand-cream/60 mb-6">
                Śledź naszą działalność, oglądaj świeże wędzenia i kontaktuj się błyskawicznie poprzez nasz fanpage na Facebooku.
              </p>
              <a 
                href="https://www.facebook.com/profile.php?id=61570585701091" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-secondary/40 hover:bg-brand-secondary/70 border border-brand-secondary/60 text-white px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all"
              >
                <Facebook className="w-4 h-4 text-brand-accent" />
                <span>Odwiedź Fanpage</span>
              </a>
            </div>

          </div>

          {/* Bottom copyright segment */}
          <div className="pt-12 mt-12 border-t border-brand-secondary/40 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-brand-cream/40 font-light">
            <div>
              © 2026 Swojskie Wyroby Nottingham. Wszystkie prawa zastrzeżone.
            </div>
            <div className="flex gap-4">
              <span>Rzemieślnicza Produkcja Wyrobów Tradycyjnych</span>
              <span>•</span>
              <span>Nottingham, Wielka Brytania</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
