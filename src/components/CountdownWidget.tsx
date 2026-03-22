import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Sparkles, Heart } from "lucide-react";

const CountdownWidget = () => {
  const [weddingDate, setWeddingDate] = useState<string>(() => {
    return localStorage.getItem("wedding_date") || "";
  });
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    if (!weddingDate) {
      setTimeLeft(null);
      return;
    }

    localStorage.setItem("wedding_date", weddingDate);

    const calculateTimeLeft = () => {
      const difference = +new Date(weddingDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, [weddingDate]);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/10 rounded-[3rem] p-12 md:p-20 text-center border border-primary/20 shadow-layered relative overflow-hidden group backdrop-blur-md"
        >
          {/* Decorative Sparks */}
          <div className="absolute top-10 left-10 text-primary animate-pulse">
            <Sparkles size={40} />
          </div>
          <div className="absolute bottom-10 right-10 text-primary animate-pulse delay-1000">
            <Sparkles size={40} />
          </div>

          <h2 className="text-4xl md:text-6xl font-serif font-bold text-gold mb-10">
            Your Royal Countdown
          </h2>

          <div className="flex flex-col items-center gap-10">
            {!weddingDate ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full max-w-md"
              >
                <p className="text-xl text-secondary-foreground/80 mb-8 italic font-medium">
                  Set the date for your majestic celebration to begin your journey.
                </p>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-gold rounded-2xl opacity-30 blur group-hover:opacity-100 transition duration-1000"></div>
                  <div className="relative flex items-center bg-background rounded-2xl p-2 border border-primary/20">
                    <Calendar className="ml-4 text-primary" size={24} />
                    <input
                      type="date"
                      className="w-full bg-transparent p-4 text-xl outline-none text-foreground font-serif"
                      onChange={(e) => setWeddingDate(e.target.value)}
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="w-full">
                <AnimatePresence mode="wait">
                  {timeLeft ? (
                    <motion.div
                      key="counter"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12"
                    >
                      {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Minutes", value: timeLeft.minutes },
                        { label: "Seconds", value: timeLeft.seconds },
                      ].map((item) => (
                        <div key={item.label} className="relative group">
                          <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10 shadow-inner group-hover:scale-105 transition-transform duration-500">
                            <span className="text-5xl md:text-7xl font-serif font-bold text-gold block mb-2">
                              {item.value.toString().padStart(2, '0')}
                            </span>
                            <span className="text-sm uppercase tracking-[0.3em] text-secondary-foreground/60 font-bold">
                              {item.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="celebration"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-10"
                    >
                      <Heart className="mx-auto text-primary mb-6 animate-bounce" size={64} />
                      <h3 className="text-3xl font-serif font-bold text-gold">The Royal Day is Here!</h3>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={() => {
                    setWeddingDate("");
                    localStorage.removeItem("wedding_date");
                  }}
                  className="mt-12 text-secondary-foreground/40 hover:text-primary transition-colors uppercase tracking-[0.2em] text-xs font-bold"
                >
                  Change Date
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CountdownWidget;
