import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { getCategorySettings, type CategorySettings } from "@/lib/firebase";
import { Link } from "react-router-dom";
import ContactSheet from "@/components/ContactSheet";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const [settings, setSettings] = useState<CategorySettings | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const settingsData = await getCategorySettings('main');
        setSettings(settingsData);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };
    loadData();
  }, []);

  const siteTitle = settings?.title || "Anjaneya Services";
  const siteSubtitle = settings?.subtitle || "Wedding & Event Solutions";

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex flex-col justify-center bg-gradient-hero overflow-visible pt-32 pb-20">
        <div className="absolute inset-0 bg-mandala opacity-[0.05] pointer-events-none" />

        {/* Floating Sparks Animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                opacity: Math.random() * 0.5
              }}
              animate={{
                y: [null, "-20%"],
                opacity: [null, 0]
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Royal Emblem Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-12 relative inline-block group"
          >
            <div className="relative p-2 rounded-full border-2 border-primary/30 group-hover:border-primary transition-colors duration-700">
              <div className="relative p-1.5 rounded-full border-4 border-primary shadow-[0_0_30px_rgba(212,175,55,0.3)] bg-primary/10">
                <img
                  src="https://tse1.mm.bing.net/th/id/OIP.2g2wAghD2LpXjoJC0461FwHaHa?pid=Api&P=0&h=180"
                  alt="Anjineya Service Logo"
                  className="w-36 h-36 md:w-52 md:h-52 rounded-full object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute -top-4 -left-4 text-primary animate-pulse">
                  <Sparkles size={32} />
                </div>
                <div className="absolute -bottom-4 -right-4 text-primary animate-pulse [animation-delay:1s]">
                  <Sparkles size={32} />
                </div>
              </div>
            </div>
            <div className="absolute -inset-6 border border-primary/20 rounded-full animate-ping [animation-duration:4s]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[0.9] font-serif font-bold mb-8 tracking-tighter text-gold py-2 block">
              {siteTitle}
            </h1>

            <div className="flex items-center justify-center gap-6 mb-10">
              <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <p className="text-xl md:text-3xl text-gold font-serif font-medium tracking-widest uppercase bg-primary/10 px-8 py-3 rounded-xl border border-primary/20 inline-block font-sans shadow-glow">
                {siteSubtitle}
              </p>
              <div className="h-[1px] w-16 bg-gradient-to-l from-transparent via-primary to-transparent" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white/90 max-w-4xl mx-auto mb-16 text-lg md:text-xl leading-relaxed font-medium italic drop-shadow-md"
          >
            "Where Royalty meets Tradition. Creating magical moments for your special day with premium mandaps,
            stunning lighting, and complete event solutions tailored to perfection."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <Link
              to="/services"
              className="group px-10 py-4 bg-gradient-gold text-white rounded-full font-bold text-lg hover:shadow-glow-lg transition-all flex items-center gap-3 border border-white/20"
            >
              Explore Services <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <ContactSheet>
              <button
                className="px-10 py-4 bg-white/5 backdrop-blur-md border border-primary/40 text-gold rounded-full font-bold text-lg hover:bg-primary/10 transition-all shadow-glow"
              >
                Call Us Now
              </button>
            </ContactSheet>
          </motion.div>
        </div>
      </section>

      {/* Majestic Features */}
      <section className="py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, hsl(260 60% 12%) 0%, hsl(270 50% 15%) 100%)' }}>
        <div className="absolute inset-0 bg-mandala opacity-[0.04] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-gold mb-8">Majestic Experience</h2>
            <div className="h-[3px] w-32 bg-gold mx-auto rounded-full shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { emoji: "🎪", title: "Royal Mandaps", desc: "Palatial ceremony spaces designed with antique finishes." },
              { emoji: "✨", title: "Imperial Lighting", desc: "Grand chandeliers and warm ambient illumination." },
              { emoji: "👑", title: "Heritage Decor", desc: "Hand-crafted elements celebrating traditional Indian artistry." }
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="text-center p-12 rounded-3xl border border-primary/20 hover:-translate-y-3 transition-all duration-500 group"
                style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(10px)' }}
              >
                <span className="text-7xl mb-8 block group-hover:scale-110 transition-transform duration-500">{f.emoji}</span>
                <h3 className="text-2xl font-serif font-bold text-gold mb-4">{f.title}</h3>
                <p className="text-white/90 text-base italic leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-20">
            <Link
              to="/services"
              className="inline-flex items-center gap-4 px-12 py-5 bg-gradient-gold text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-glow-lg group border border-white/20"
            >
              View All Services <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
