import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
  price?: string;
  link: string;
  buttonText?: string;
}

const ServiceCard = ({
  title,
  description,
  image = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
  price,
  link,
  buttonText = "View Details"
}: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border/50 flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {price && (
          <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full shadow-layered border border-white/20 text-sm font-bold text-white tracking-widest uppercase">
            {price}
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="w-16 h-16 border border-white/30 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-12 h-12 border border-white/50 rounded-full" />
          </div>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow z-10 relative">
        <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-saffron/20 to-transparent" />

        <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4 group-hover:text-saffron transition-colors duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow line-clamp-3 font-medium">
          {description}
        </p>

        <Link
          to={link}
          className="relative overflow-hidden inline-flex items-center justify-center w-full py-4 bg-secondary/5 text-foreground rounded-xl font-bold text-xs uppercase tracking-widest group/btn transition-all duration-500 border border-border/50 hover:border-saffron hover:text-saffron shadow-sm hover:shadow-layered"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-saffron to-gold opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10 group-hover/btn:text-white transition-colors duration-500">{buttonText}</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
