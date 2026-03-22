import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import PageHeader from "@/components/PageHeader";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { useCategorySettings } from "@/hooks/useCategorySettings";

interface ServiceVariety {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  price: string | null;
}

const Lighting = () => {
  const [varieties, setVarieties] = useState<ServiceVariety[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { settings, loading: settingsLoading } = useCategorySettings(
    "lighting",
    "Professional Lighting Services",
    "Decorative lighting for weddings, parties, and corporate events"
  );

  useEffect(() => {
    const fetchVarieties = async () => {
      try {
        const servicesRef = collection(db, "services");
        const q = query(
          servicesRef, 
          where("category", "==", "Lighting"), 
          where("is_active", "==", true),
          orderBy("display_order")
        );
        
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as ServiceVariety[];

        setVarieties(data);
      } catch (error) {
        console.error("Error fetching varieties:", error);
      }
      setIsLoading(false);
    };

    fetchVarieties();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <PageHeader 
        title="Lighting Varieties" 
        subtitle="Professional lighting solutions for every occasion"
      />

      <div className="container mx-auto px-4 py-16 flex-1">
        {isLoading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : varieties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {varieties.map((variety, index) => (
              <motion.div
                key={variety.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ServiceCard
                  title={variety.name}
                  description={variety.description || ""}
                  image={variety.image_url || "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=400"}
                  price={variety.price || undefined}
                  link={`/service-details/${variety.id}`}
                  buttonText="View Gallery"
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No varieties available at the moment. Please check back later.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Lighting;
