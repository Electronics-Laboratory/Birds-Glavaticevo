/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { 
  ChevronDown, 
  Leaf, 
  Bird, 
  ShieldCheck, 
  Globe, 
  Menu, 
  X,
  Instagram,
  Twitter,
  ExternalLink,
  Volume2,
  VolumeX
} from "lucide-react";
import { cn } from "./lib/utils";

const SEAL_IMG = "/src/assets/images/elizabeth_of_bosnia_botanical_seal_1779182096044.png";
const HERO_IMG = "/src/assets/images/gardens_of_eden_aviary_dome_1779182115381.png";
const LOGO_IMG = "/src/assets/images/gardens_of_eden_branding_logo_1779182133873.png";
const FBIH_LOGO = "/src/assets/images/fbih_official_logo_1779267354253.png";
const FBIH_FLAG = "/src/assets/images/fbih_flag_elegant_1779267375035.png";
const PARTNERS_GRID = "/src/assets/images/unesco_eu_partners_grid_1779267395471.png";

// --- Components ---

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "bg-ivory/80 backdrop-blur-md shadow-sm py-2" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={LOGO_IMG} alt="Logo" className="h-10 md:h-12 mix-blend-multiply" />
          <span className={cn(
            "font-serif text-lg tracking-tighter transition-colors duration-300",
            isScrolled ? "text-forest" : "text-ivory"
          )}>
            The Gardens of EDEN
          </span>
        </div>

        {/* Desktop Nav */}
        <div className={cn(
          "hidden md:flex items-center gap-8 uppercase text-[10px] tracking-widest font-semibold",
          isScrolled ? "text-forest/80" : "text-ivory/80"
        )}>
          {["Origins", "The Seal", "Aviary", "Partners"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="hover:text-gold transition-colors"
            >
              {item}
            </a>
          ))}
          <button className={cn(
            "px-6 py-2 rounded-full border transition-all duration-300",
            isScrolled 
              ? "border-forest text-forest hover:bg-forest hover:text-ivory" 
              : "border-ivory text-ivory hover:bg-ivory hover:text-forest"
          )}>
            Visit
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-ivory"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-forest z-[60] flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-ivory text-2xl">Eden</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-ivory">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-ivory text-4xl font-serif">
              {["Origins", "The Seal", "Aviary", "Partners"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} id="origins" className="relative h-[100vh] overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={HERO_IMG} 
          alt="Aviary Dome" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center text-ivory px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <span className="uppercase text-xs tracking-[0.4em] font-medium mb-4 block text-gold">
            A Legacy Reborn
          </span>
          <h1 className="text-6xl md:text-9xl font-serif tracking-tighter leading-tight mb-8">
            The Gardens <br /> 
            <span className="italic">of</span> EDEN
          </h1>
          <p className="max-w-xl mx-auto text-lg md:text-xl font-light leading-relaxed opacity-90 mb-12">
            Where historical regency meets modern sustainability. A sanctuary inspired by the Terra Carta and the Bosnian spirit.
          </p>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-gold cursor-pointer"
            onClick={() => {
              document.getElementById("the-seal")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="uppercase text-[10px] tracking-widest font-bold">Discover</span>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

const SectionHeading = ({ number, title, subtitle }: { number: string, title: string, subtitle: string }) => (
  <div className="mb-20">
    <div className="flex items-center gap-4 mb-2">
      <span className="font-display font-medium text-gold text-sm tracking-widest">{number}</span>
      <div className="h-px bg-gold/30 flex-grow" />
    </div>
    <h2 className="text-4xl md:text-6xl font-serif text-forest mb-4">{title}</h2>
    <p className="text-forest/60 uppercase text-xs tracking-widest font-bold">{subtitle}</p>
  </div>
);

const SealSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} id="the-seal" className="py-24 md:py-60 bg-ivory overflow-hidden relative">
      {/* Decorative background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.02] pointer-events-none">
        <span className="text-[30vw] font-serif whitespace-nowrap">ELIZABETH</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <SectionHeading 
              number="01" 
              title="Sacred Insignia" 
              subtitle="Synthesis of History & Ecology"
            />
            <div className="space-y-8 text-lg font-light text-forest/80 leading-relaxed">
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-gold first-letter:mr-3 first-letter:float-left">
                The regality of the <span className="font-medium text-forest">Kotromanić</span> dynasty meets the restorative promise of the <span className="italic">Terra Carta</span>. Our emblem is a meticulous reconstruction of the primary seal used by Queen Elizabeth of Bosnia (1353).
              </p>
              <div className="p-8 border-l border-gold/40 bg-gold/5 italic">
                "Syntagma historicum de sigillis regum quorum seal qunne Elizabeth of Bosnia" — Our archive celebrates the transition from purely royal authority to a collaborative regency with the living world.
              </div>
              <p>
                In our showcase, we display the original wax-inspired relief alongside the digital rendering, highlighting the transformation of the Bosnian Lily into a beacon of biodiversity.
              </p>
              <div className="pt-8">
                <button className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gold hover:text-forest transition-colors">
                  <span>View Historical Archive</span>
                  <div className="w-12 h-px bg-gold group-hover:w-16 transition-all" />
                </button>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              style={{ rotate, y }}
              className="relative z-10"
            >
              <div className="absolute inset-0 bg-gold/10 rounded-full blur-[100px] -z-10" />
              <img 
                src={SEAL_IMG} 
                alt="Bosnian Botanical Seal" 
                className="w-full max-w-lg mx-auto drop-shadow-[0_35px_60px_rgba(11,36,24,0.3)]"
              />
            </motion.div>
            
            {/* Annotation Overlay */}
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ delay: 1 }}
               className="absolute top-0 right-0 md:-right-10 bg-ivory/90 backdrop-blur-sm p-6 border border-gold/20 shadow-xl max-w-[200px] z-20"
            >
               <span className="text-[10px] uppercase font-bold tracking-widest text-gold mb-2 block">Seal Detail IX</span>
               <p className="text-xs text-forest/70 leading-relaxed font-medium">The Fleur-de-lis of Bosnia, reimagined as a growing vine to signify regenerative life cycles.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AviarySection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "pSZGMAidu9E";

  return (
    <section id="aviary" className="py-24 md:py-40 bg-forest text-ivory relative overflow-hidden">
      {/* Hidden YouTube Audio Layer */}
      {isPlaying && (
        <div className="absolute opacity-0 pointer-events-none">
          <iframe 
            width="1" 
            height="1" 
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`} 
            allow="autoplay"
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <SectionHeading 
              number="02" 
              title="The Aviary Dome" 
              subtitle="A Celestial Sanctuary"
            />
          </div>
          
          {/* Sound Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className={cn(
              "flex items-center gap-4 px-6 py-3 rounded-full border transition-all duration-500 group",
              isPlaying ? "bg-gold border-gold text-forest" : "border-ivory/20 text-ivory hover:border-gold/50"
            )}
          >
            <div className="relative">
              {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
              {isPlaying && (
                <motion.div 
                  animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-forest rounded-full"
                />
              )}
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
              {isPlaying ? "Ambient Song Active" : "Enable Soundscape"}
            </span>
          </motion.button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 relative group overflow-hidden rounded-2xl h-[500px] shadow-2xl">
             <img 
               src={HERO_IMG} 
               alt="Dome Interior" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-forest/90 to-transparent flex flex-col justify-end p-10">
               <h3 className="text-3xl font-serif mb-2">Exotic Botanical Dome</h3>
               <p className="opacity-70 max-w-md">Our centerpiece Victorian glass structure, housing over 400 species of rare flora and songbirds.</p>
             </div>
          </div>
          
          <div className="flex flex-col justify-between py-4">
             <div className="space-y-12">
                <div className="flex gap-6 items-start">
                  <div className="p-3 bg-ivory/5 rounded-lg border border-ivory/10">
                    <Bird className="text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif mb-2">Aviary Conservatory</h4>
                    <p className="text-sm opacity-60 leading-relaxed">Dedicated to the preservation of migratory wonders from the Dinaric Alps.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-3 bg-ivory/5 rounded-lg border border-ivory/10">
                    <Leaf className="text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif mb-2">Rare Flora Index</h4>
                    <p className="text-sm opacity-60 leading-relaxed">Cultivating the endemic species of the Bosnian mountains in a paradise climate.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-3 bg-ivory/5 rounded-lg border border-ivory/10">
                    <Globe className="text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif mb-2">Sustainable Micro-Climate</h4>
                    <p className="text-sm opacity-60 leading-relaxed">Harnessing advanced regenerative technologies to maintain a perfect ecosystem.</p>
                  </div>
                </div>
             </div>

             <button className="mt-12 w-full py-4 border border-ivory/20 rounded-full flex items-center justify-center gap-2 hover:bg-ivory hover:text-forest transition-all duration-300">
               <span>View Collective</span>
               <ExternalLink size={16} />
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const PartnershipsAndGovernance = () => {
  return (
    <section id="partners" className="py-24 md:py-40 bg-ivory overflow-hidden relative border-t border-forest/5">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          number="05" 
          title="Consortium & Alliances" 
          subtitle="Institutional Governance"
        />

        {/* Institutional Partners Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
          <div>
            <h3 className="text-3xl font-serif text-forest mb-6">Global Stewardship</h3>
            <p className="text-forest/70 font-light leading-relaxed mb-8">
              The Gardens of EDEN operates under the framework of international sustainability and cultural preservation, aligning with the European Union's green directives and the UNESCO World Heritage standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <a 
                href="https://sustainableleatherfoundation.com/sustainable-markets-initiative-terra-carta/" 
                target="_blank" 
                rel="no-referrer"
                className="p-6 border border-forest/10 rounded-xl hover:border-gold/30 transition-all group"
              >
                <div className="text-gold mb-3"><Globe size={24} /></div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-1 group-hover:text-gold">Terra Carta</h4>
                <p className="text-[10px] opacity-60">Sustainable Markets Initiative</p>
              </a>
              <div className="p-6 border border-forest/10 rounded-xl">
                 <div className="text-gold mb-3"><ShieldCheck size={24} /></div>
                 <h4 className="text-sm font-bold uppercase tracking-widest mb-1">UNESCO</h4>
                 <p className="text-[10px] opacity-60">Heritage Site Preservation</p>
              </div>
              <div className="p-6 border border-forest/10 rounded-xl">
                 <div className="text-gold mb-3"><Globe size={24} /></div>
                 <h4 className="text-sm font-bold uppercase tracking-widest mb-1">European Union</h4>
                 <p className="text-[10px] opacity-60">Regional Development Alignment</p>
              </div>
            </div>
            <img src={PARTNERS_GRID} alt="Partnerships Grid" className="w-full mix-blend-multiply opacity-80" />
          </div>

          <div className="bg-forest p-12 rounded-3xl text-ivory relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <img src={FBIH_LOGO} alt="" className="w-full grayscale brightness-200" />
             </div>
             <img src={FBIH_FLAG} alt="FBiH Flag" className="h-12 mb-8 rounded shadow-lg" />
             <h3 className="text-2xl font-serif mb-6 italic">Governance & Authority</h3>
             <div className="space-y-6 text-sm opacity-80 font-light">
                <div className="border-b border-ivory/10 pb-4">
                  <p className="uppercase text-[10px] tracking-widest font-bold text-gold mb-1">Entity</p>
                  <p className="text-lg">Federation of Bosnia and Herzegovina</p>
                  <p className="text-xs opacity-60">Herzegovina-Neretva Canton</p>
                </div>
                <div className="border-b border-ivory/10 pb-4">
                  <p className="uppercase text-[10px] tracking-widest font-bold text-gold mb-1">Institutional Base</p>
                  <p>KONJIC 88400 - KOSTAJNICA BB</p>
                  <p className="font-semibold text-ivory">KOSTAJNICA Co-Ltd. KONJIC</p>
                  <p className="text-[10px] opacity-50 mt-2">ID: 4227525020001 | MB: 4227525020001</p>
                </div>
             </div>
          </div>
        </div>

        {/* Consortium / Lab Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-forest/10 pt-16">
          <div className="flex gap-8">
            <div className="h-20 w-px bg-gold/30 shrink-0" />
            <div>
              <h4 className="text-lg font-serif text-forest mb-2">The Buro Design Lab</h4>
              <p className="text-xs text-forest/60 leading-relaxed uppercase tracking-widest font-bold mb-4">Canton Sarajevo - Sarajevo 71000</p>
              <p className="text-sm text-forest/70 font-light">Headquarters: Marsala Tita 9 - 12</p>
            </div>
          </div>
          <div className="flex gap-8">
            <div className="h-20 w-px bg-gold/30 shrink-0" />
            <div>
              <h4 className="text-lg font-serif text-forest mb-2">8-TH Consortium Inc.</h4>
              <p className="text-xs text-forest/60 leading-relaxed uppercase tracking-widest font-bold mb-4">Q-Law Center & Strategic Development</p>
              <p className="text-sm text-forest/70 font-light">International collaborative ventures in regenerative architecture and legal frameworks for ecological protection.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-forest text-ivory py-20 border-t border-ivory/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
        <div className="max-w-sm">
          <img src={LOGO_IMG} alt="Logo" className="h-16 mb-6 brightness-0 invert opacity-40 mix-blend-screen" />
          <p className="text-ivory/60 font-light leading-relaxed">
            The Gardens of EDEN is a collaborative project bridging the gap between historical heritage and environmental stewardship.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
          <div>
            <h5 className="uppercase text-[10px] tracking-widest font-bold text-gold mb-6">Archive</h5>
            <ul className="space-y-4 text-sm opacity-60 font-light">
              <li><a href="#" className="hover:text-gold">Sigillis Regum</a></li>
              <li><a href="#" className="hover:text-gold">Botanical Index</a></li>
              <li><a href="#" className="hover:text-gold">Dinaric Fauna</a></li>
            </ul>
          </div>
          <div>
            <h5 className="uppercase text-[10px] tracking-widest font-bold text-gold mb-6">Social</h5>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-ivory/10 rounded-full hover:bg-gold hover:border-gold transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 border border-ivory/10 rounded-full hover:bg-gold hover:border-gold transition-all"><Twitter size={18} /></a>
            </div>
          </div>
          <div className="hidden md:block">
            <h5 className="uppercase text-[10px] tracking-widest font-bold text-gold mb-6">Location</h5>
            <p className="text-sm opacity-60 font-light">The High Plateaus,<br />Sarajevo, BA</p>
          </div>
        </div>
      </div>
      
      <div className="pt-10 border-t border-ivory/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold">
          © 2026 The Gardens of Eden. All Rights Reserved.
        </span>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-40 font-bold">
          <a href="#" className="hover:text-gold">Privacy</a>
          <a href="#" className="hover:text-gold">Terms</a>
          <a href="#" className="hover:text-gold">Sustainability Report</a>
        </div>
      </div>
    </div>
  </footer>
);

const BotanicalGallery = () => {
  const images = [
    { src: "/src/assets/images/rare_endemic_flower_bosnia_1779182230242.png", title: "Endemic Flora", category: "Dinaric Alps" },
    { src: "/src/assets/images/exotic_bird_aviary_1779182253823.png", title: "Iridescent Passerine", category: "Aviary Inhabitant" },
    { src: HERO_IMG, title: "Grand Conservatory", category: "Architecture" },
  ];

  return (
    <section className="py-24 md:py-40 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          number="04" 
          title="The Living Collection" 
          subtitle="Curation of Wonder"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
                 <img 
                   src={img.src} 
                   alt={img.title} 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-forest/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-gold block mb-2">{img.category}</span>
              <h4 className="text-2xl font-serif text-forest">{img.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <SealSection />
      <AviarySection />
      <BotanicalGallery />
      <PartnershipsAndGovernance />
      <Footer />
    </div>
  );
}

