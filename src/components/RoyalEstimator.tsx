import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ChevronLeft, Sparkles, Building, Users, Clock, Star } from "lucide-react";

interface Step {
  id: number;
  title: string;
  icon: any;
  options: { label: string; price: number; icon?: string }[];
}

const steps: Step[] = [
  {
    id: 1,
    title: "Event Type",
    icon: Building,
    options: [
      { label: "Grand Wedding", price: 50000 },
      { label: "Intimate Ceremony", price: 20000 },
      { label: "Reception", price: 30000 },
      { label: "Engagement", price: 15000 }
    ]
  },
  {
    id: 2,
    title: "Imperial Attendance",
    icon: Users,
    options: [
      { label: "Under 100 Guests", price: 0 },
      { label: "100-300 Guests", price: 10000 },
      { label: "300-600 Guests", price: 25000 },
      { label: "600+ Royal Guests", price: 50000 }
    ]
  },
  {
    id: 3,
    title: "Majestic Services",
    icon: Star,
    options: [
      { label: "Premium Mandap", price: 30000 },
      { label: "Luxury Lighting", price: 15000 },
      { label: "Royal Entry Decor", price: 20000 },
      { label: "Stage & Backdrop", price: 12000 }
    ]
  }
];

const RoyalEstimator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, any>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (stepId: number, option: any) => {
    setSelections(prev => ({ ...prev, [stepId]: option }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateTotal = () => {
    return Object.values(selections).reduce((acc, curr) => acc + curr.price, 0);
  };

  return (
    <section className="py-32 bg-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-mandala opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-7xl font-serif font-bold text-gold mb-6">Royal Event Builder</h2>
          <p className="text-secondary-foreground/70 text-lg italic max-w-2xl mx-auto">
            "Design your majestic celebration and receive an instant imperial estimation for your grand day."
          </p>
        </div>

        <div className="bg-background/40 backdrop-blur-xl border border-primary/20 rounded-[3rem] p-8 md:p-20 shadow-layered relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-primary/10">
            <motion.div 
              className="h-full bg-gradient-gold" 
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>

          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                    {(() => {
                      const Icon = steps[currentStep].icon;
                      return <Icon size={32} />;
                    })()}
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.3em] text-primary/60 font-bold mb-2 block">Step {currentStep + 1} of {steps.length}</span>
                    <h3 className="text-3xl md:text-5xl font-serif font-bold text-gold">{steps[currentStep].title}</h3>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {steps[currentStep].options.map((option) => (
                    <button
                      key={option.label}
                      onClick={() => handleSelect(steps[currentStep].id, option)}
                      className={`text-left p-8 rounded-3xl border-2 transition-all duration-500 group relative overflow-hidden ${
                        selections[steps[currentStep].id]?.label === option.label
                          ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(212,175,55,0.2)]'
                          : 'border-primary/10 bg-background/50 hover:border-primary/40'
                      }`}
                    >
                      <div className="flex justify-between items-center relative z-10">
                        <span className="text-xl md:text-2xl font-serif font-bold text-foreground group-hover:text-gold transition-colors">{option.label}</span>
                        {selections[steps[currentStep].id]?.label === option.label && (
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                            <Check size={16} strokeWidth={4} />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-8 border-t border-primary/10">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="flex items-center gap-3 text-secondary-foreground/40 hover:text-primary disabled:opacity-0 transition-all font-bold uppercase tracking-widest"
                  >
                    <ChevronLeft size={20} /> Back
                  </button>
                  <button
                    onClick={nextStep}
                    disabled={!selections[steps[currentStep].id]}
                    className="flex items-center gap-4 px-12 py-5 bg-gradient-gold text-primary-foreground rounded-full font-bold text-lg hover:scale-105 transition-all shadow-lg disabled:opacity-30 disabled:grayscale"
                  >
                    {currentStep === steps.length - 1 ? "Finish Builder" : "Next Step"} <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-12"
              >
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary animate-pulse">
                  <Sparkles size={48} />
                </div>
                <div>
                  <h3 className="text-4xl md:text-6xl font-serif font-bold text-gold mb-6">Your Imperial Estimate</h3>
                  <div className="text-7xl md:text-9xl font-serif font-bold text-gold py-10 bg-primary/5 rounded-[4rem] border border-primary/10 shadow-inner mb-8">
                    ₹{calculateTotal().toLocaleString()}*
                  </div>
                  <p className="text-secondary-foreground/60 italic max-w-sm mx-auto mb-12">
                    *This is an approximate base estimation. Contact our royal advisors for a detailed custom itinerary.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <button
                    onClick={() => { setIsFinished(false); setCurrentStep(0); setSelections({}); }}
                    className="px-10 py-5 border-2 border-primary/30 text-gold rounded-full font-bold hover:bg-primary/10 transition-all"
                  >
                    Start Over
                  </button>
                  <button 
                    onClick={() => {
                      const total = calculateTotal();
                      window.location.href = `/booking?service=${encodeURIComponent("Royal Event Estimate")}&price=${total}`;
                    }}
                    className="px-10 py-5 bg-gradient-gold text-primary-foreground rounded-full font-bold shadow-lg hover:scale-105 transition-all"
                  >
                    Secure This Quote
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default RoyalEstimator;
