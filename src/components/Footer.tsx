import { useState, useEffect } from "react";
import { Phone, MapPin, Instagram, Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

interface ContactSettings {
  contact_phone: string;
  contact_email: string;
  contact_address: string;
  whatsapp_number: string;
}

const Footer = () => {
  const [settings, setSettings] = useState<ContactSettings>({
    contact_phone: "",
    contact_email: "",
    contact_address: "",
    whatsapp_number: "",
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settingsRef = collection(db, "site_settings");
        const q = query(
          settingsRef, 
          where("setting_key", "in", ["contact_phone", "contact_email", "contact_address", "whatsapp_number"])
        );
        
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => doc.data());

        const settingsMap: Partial<ContactSettings> = {};
        data?.forEach((item: any) => {
          settingsMap[item.setting_key as keyof ContactSettings] = item.setting_value || "";
        });

        setSettings({
          contact_phone: settingsMap.contact_phone || "",
          contact_email: settingsMap.contact_email || "",
          contact_address: settingsMap.contact_address || "",
          whatsapp_number: settingsMap.whatsapp_number || "",
        });
      } catch (error) {
        console.error("Error fetching contact settings:", error);
      }
    };

    fetchSettings();
  }, []);

  const handleWhatsAppClick = () => {
    if (settings.whatsapp_number) {
      const cleanNumber = settings.whatsapp_number.replace(/\D/g, "");
      window.open(`https://wa.me/${cleanNumber}`, "_blank");
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden py-24 text-primary-foreground" style={{ background: 'linear-gradient(to bottom, hsl(270 50% 18%), hsl(280 40% 22%), hsl(260 60% 12%))' }}>
      <div className="absolute inset-0 bg-mandala opacity-[0.05] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-20">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-5 group">
              <div className="relative">
                <div className="relative p-1 rounded-full border-2 border-primary/40 group-hover:border-primary transition-colors duration-500">
                  <img 
                    src="https://tse1.mm.bing.net/th/id/OIP.2g2wAghD2LpXjoJC0461FwHaHa?pid=Api&P=0&h=180" 
                    alt="Anjineya Service Logo" 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              <span className="text-3xl font-serif font-bold tracking-tighter text-gold">Anjaneya Service</span>
            </Link>
            <p className="text-white/70 text-lg leading-relaxed max-w-sm italic">
              "Excellence in every detail. We curate royal celebrations that leave an eternal impression on your guests and your heart."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-2xl mb-10 uppercase tracking-[0.2em] text-gold">The Empire</h4>
            <div className="flex flex-col gap-5">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Wedding Mandap", path: "/mandap" },
                { name: "Lighting", path: "/lighting" }
              ].map((link) => (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className="text-white/80 hover:text-gold transition-all duration-300 flex items-center gap-3 hover:translate-x-3 text-lg font-medium"
                >
                  <div className="w-2 h-2 rounded-full bg-gold/60" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-2xl mb-10 uppercase tracking-[0.2em] text-gold">Royal Court</h4>
            <div className="flex flex-col gap-8">
              {settings.contact_phone && (
                <a 
                  href={`tel:${settings.contact_phone}`} 
                  className="flex items-center gap-5 text-white/80 hover:text-gold transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/40 transition-colors border border-primary/20 shadow-inner">
                    <Phone size={24} className="text-gold" />
                  </div>
                  <span className="text-xl font-medium tracking-wide">{settings.contact_phone}</span>
                </a>
              )}
              {settings.whatsapp_number && (
                <button 
                  onClick={handleWhatsAppClick}
                  className="flex items-center gap-5 text-white/80 hover:text-gold transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/40 transition-colors border border-primary/20 shadow-inner">
                    <MessageCircle size={24} className="text-gold" />
                  </div>
                  <span className="text-xl font-medium tracking-wide">{settings.whatsapp_number}</span>
                </button>
              )}
              {settings.contact_address && (
                <div className="flex items-start gap-5 text-white/80">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 border border-primary/20 shadow-inner">
                    <MapPin size={24} className="text-gold" />
                  </div>
                  <span className="whitespace-pre-line text-lg leading-relaxed pt-1.5 italic">{settings.contact_address}</span>
                </div>
              )}
              <a 
                href="https://instagram.com/anjineya_service" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-5 text-white/80 hover:text-gold transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/40 transition-colors border border-primary/20 shadow-inner">
                  <Instagram size={24} className="text-gold" />
                </div>
                <span className="text-xl font-medium tracking-wide">@anjaneya_service</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-24 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-white/40 text-sm tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Anjineya Service. All rights reserved.</p>
          <div className="flex gap-12">
            <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
