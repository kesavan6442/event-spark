import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Camera, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

interface ServiceDetailData {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  gallery?: string[];
  price: string | null;
  category: string | null;
}

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState<ServiceDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, "services", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setService({ id: docSnap.id, ...docSnap.data() } as ServiceDetailData);
        }
      } catch (error) {
        console.error("Error fetching service details:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchService();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-3xl font-serif mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">The service you are looking for does not exist or has been removed.</p>
          <Link to="/services" className="px-6 py-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity">
            Browse All Services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const allImages = [service.image_url, ...(service.gallery || [])].filter(Boolean) as string[];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="bg-gradient-navbar pt-24 pb-12">
        <div className="container mx-auto px-4">
          <Link 
            to={-1 as any} 
            className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Varieties
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center md:text-left"
          >
            <span className="inline-block px-3 py-1 bg-saffron/20 text-saffron rounded-full text-sm font-medium mb-4">
              {service.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">
              {service.name}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex-1">
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {allImages.length > 0 ? (
            allImages.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all aspect-square"
                onClick={() => setActiveImage(img)}
              >
                <img 
                  src={img} 
                  alt={`${service.name} Image ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="text-white w-10 h-10" />
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-border rounded-xl">
              <p className="text-muted-foreground">No images available for this design yet.</p>
            </div>
          )}
        </div>

        {/* Floating Book Button Action */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center pb-8"
        >
          <Link 
            to={`/booking?service=${encodeURIComponent(service.name)}`}
            className="inline-flex items-center px-12 py-5 bg-gradient-accent text-accent-foreground rounded-full font-bold text-xl hover:opacity-90 shadow-2xl transition-all hover:scale-[1.05]"
          >
            Book {service.name} Now
          </Link>
        </motion.div>
      </div>

      <Footer />

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2 bg-muted/50 text-foreground rounded-full hover:bg-muted transition-colors"
              onClick={() => setActiveImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={activeImage} 
              alt="Fullscreen view" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceDetail;
