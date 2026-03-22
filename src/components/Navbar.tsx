import { Link, useLocation } from "react-router-dom";
import { Menu, X, User, LogOut, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import ContactSheet from "@/components/ContactSheet";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { user, isAdmin, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  const isTransparent = isHome && !isScrolled;
  const textColor = isTransparent ? "text-primary-foreground" : "text-foreground";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isTransparent 
        ? "bg-transparent py-4" 
        : "bg-background/80 backdrop-blur-xl shadow-layered py-0"
    }`}>
      {!isTransparent && (
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      )}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src="https://tse1.mm.bing.net/th/id/OIP.2g2wAghD2LpXjoJC0461FwHaHa?pid=Api&P=0&h=180" 
                alt="Anjineya Service Logo" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-primary shadow-md transition-transform duration-500 group-hover:after:scale-110"
              />
              <div className="absolute -inset-1 border border-primary/20 rounded-full group-hover:scale-110 transition-transform duration-500" />
            </div>
            <span className={`text-xl md:text-2xl font-serif font-bold tracking-tight ${isTransparent ? 'text-primary' : 'text-foreground'} transition-colors`}>
              Anjaneya Service
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative group py-2 ${textColor}/90 hover:text-primary transition-colors font-medium text-sm uppercase tracking-widest`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
              </Link>
            ))}
            <ContactSheet>
              <button className={`relative group py-2 ${textColor}/90 hover:text-primary transition-colors font-medium text-sm uppercase tracking-widest`}>
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
              </button>
            </ContactSheet>
            <Link
              to="/services"
              className="relative overflow-hidden group px-8 py-3 bg-gradient-accent text-accent-foreground rounded-full font-bold text-sm uppercase tracking-widest transition-all shadow-md hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:-translate-y-1"
            >
              <span className="relative z-10">Book Now</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className={`flex items-center gap-2 px-4 py-2 ${textColor}/90 hover:text-primary transition-colors font-medium tracking-wide`}
              >
                <Settings size={18} />
                Admin
              </Link>
            )}
            {user ? (
              <button
                onClick={signOut}
                className={`flex items-center gap-2 px-4 py-2 ${textColor}/90 hover:text-primary transition-colors font-medium tracking-wide`}
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <Link
                to="/auth"
                className={`flex items-center gap-2 px-4 py-2 ${textColor}/90 hover:text-primary transition-colors font-medium tracking-wide`}
              >
                <User size={18} />
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 ${textColor} transition-colors`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden ${isTransparent ? 'bg-black/90 backdrop-blur-lg' : 'bg-background/95 backdrop-blur-lg'} border-t border-border/10 shadow-xl`}
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`${isTransparent ? 'text-white' : 'text-foreground'} hover:text-saffron transition-colors font-medium text-lg`}
                >
                  {link.name}
                </Link>
              ))}
              <ContactSheet>
                <button 
                  onClick={() => setIsOpen(false)}
                  className={`${isTransparent ? 'text-white' : 'text-foreground'} hover:text-saffron transition-colors font-medium text-lg text-left`}
                >
                  Contact
                </button>
              </ContactSheet>
              <Link
                to="/services"
                onClick={() => setIsOpen(false)}
                className="px-6 py-3.5 bg-gradient-accent text-accent-foreground rounded-xl font-semibold text-center mt-2 shadow-md"
              >
                Book Now
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-center gap-2 px-6 py-3 ${isTransparent ? 'text-white border-white/20' : 'text-foreground border-border'} hover:text-saffron transition-colors font-medium border rounded-xl`}
                >
                  <Settings size={18} />
                  Admin Panel
                </Link>
              )}
              {user ? (
                <button
                  onClick={() => {
                    signOut();
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-center gap-2 px-6 py-3 ${isTransparent ? 'text-white border-white/20' : 'text-foreground border-border'} hover:text-saffron transition-colors font-medium border rounded-xl`}
                >
                  <LogOut size={18} />
                  Logout
                </button>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-center gap-2 px-6 py-3 ${isTransparent ? 'text-white border-white/20' : 'text-foreground border-border'} hover:text-saffron transition-colors font-medium border rounded-xl`}
                >
                  <User size={18} />
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
