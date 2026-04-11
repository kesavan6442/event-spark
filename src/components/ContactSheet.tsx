import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, MessageCircle, Instagram, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

interface ContactSettings {
  contact_phone: string;
  contact_email: string;
  contact_address: string;
  whatsapp_number: string;
}

interface ContactSheetProps {
  children: React.ReactNode;
}

const ContactSheet = ({ children }: ContactSheetProps) => {
  const [settings, setSettings] = useState<ContactSettings>({
    contact_phone: "",
    contact_email: "",
    contact_address: "",
    whatsapp_number: "",
  });
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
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
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="bg-gradient-to-b from-maroon to-maroon/95 border-saffron/20 overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-primary-foreground font-serif text-2xl flex items-center gap-3">
            <img 
              src="https://tse1.mm.bing.net/th/id/OIP.2g2wAghD2LpXjoJC0461FwHaHa?pid=Api&P=0&h=180" 
              alt="Anjineya Service Logo" 
              className="w-10 h-10 rounded-full object-cover border-2 border-saffron"
            />
            Contact Us
          </SheetTitle>
        </SheetHeader>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-saffron"></div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {settings.contact_phone && (
              <a 
                href={`tel:${settings.contact_phone}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-saffron/20 flex items-center justify-center group-hover:bg-saffron/30 transition-colors">
                  <Phone className="w-6 h-6 text-saffron" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Phone</p>
                  <p className="text-primary-foreground font-medium text-lg">{settings.contact_phone}</p>
                </div>
              </a>
            )}

            {settings.whatsapp_number && (
              <button 
                onClick={handleWhatsAppClick}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-green-600/20 hover:bg-green-600/30 transition-colors group text-left"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">WhatsApp</p>
                  <p className="text-primary-foreground font-medium text-lg">{settings.whatsapp_number}</p>
                </div>
              </button>
            )}

            {settings.contact_email && (
              <a 
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-saffron/20 flex items-center justify-center group-hover:bg-saffron/30 transition-colors">
                  <Mail className="w-6 h-6 text-saffron" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Email</p>
                  <p className="text-primary-foreground font-medium text-lg break-all">{settings.contact_email}</p>
                </div>
              </a>
            )}

            {settings.contact_address && (
              <div className="flex items-start gap-4 p-4 rounded-xl bg-primary-foreground/10">
                <div className="w-12 h-12 rounded-full bg-saffron/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-saffron" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Address</p>
                  <p className="text-primary-foreground font-medium whitespace-pre-line">{settings.contact_address}</p>
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-primary-foreground/10">
              <p className="text-primary-foreground font-serif text-xl mb-4">Send an Inquiry</p>
              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                  const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
                  const msg = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

                  if (!name || !phone) return;

                  try {
                    const { addDoc, collection, Timestamp } = await import("firebase/firestore");
                    const { db } = await import("@/lib/firebase");
                    await addDoc(collection(db, "bookings"), {
                      customer_name: name,
                      mobile: phone,
                      notes: msg,
                      service_name: "General Inquiry",
                      status: "inquiry",
                      event_date: new Date().toISOString().split('T')[0],
                      event_time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      created_at: Timestamp.now(),
                      updated_at: Timestamp.now()
                    });
                    form.reset();
                    alert("Your inquiry has been sent! We will contact you soon.");
                  } catch (err) {
                    console.error("Inquiry error:", err);
                    alert("Failed to send inquiry. Please try again.");
                  }
                }}
                className="space-y-4"
              >
                <input 
                  name="name"
                  placeholder="Your Name" 
                  required
                  className="w-full px-4 py-2 bg-primary-foreground/10 border border-saffron/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/40 outline-none focus:border-saffron/50 transition-colors"
                />
                <input 
                  name="phone"
                  type="tel"
                  placeholder="Phone Number" 
                  required
                  className="w-full px-4 py-2 bg-primary-foreground/10 border border-saffron/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/40 outline-none focus:border-saffron/50 transition-colors"
                />
                <textarea 
                  name="message"
                  placeholder="Your Message..." 
                  rows={3}
                  className="w-full px-4 py-2 bg-primary-foreground/10 border border-saffron/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/40 outline-none focus:border-saffron/50 transition-colors resize-none"
                />
                <button 
                  type="submit"
                  className="w-full py-3 bg-saffron text-maroon font-bold rounded-lg hover:bg-gold transition-colors shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>

            {!settings.contact_phone && !settings.contact_email && !settings.contact_address && !settings.whatsapp_number && (
              <div className="text-center py-8 text-primary-foreground/60">
                <p>Contact details not configured yet.</p>
                <p className="text-sm mt-2">Please check back later.</p>
              </div>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default ContactSheet;
