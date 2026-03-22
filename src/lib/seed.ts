import { db } from "./firebase";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";

const DEFAULT_SERVICES = [
  // Wedding Mandap
  {
    name: "Classic Floral Mandap",
    category: "Wedding Mandap",
    description: "Traditional design with fresh rose and jasmine decorations",
    image_url: "https://i.pinimg.com/originals/59/0c/da/590cda3575908c87e1f14804ae46e155.jpg",
    price: "₹25,000 onwards",
    is_active: true,
    display_order: 1
  },
  {
    name: "Modern Crystal Mandap",
    category: "Wedding Mandap",
    description: "Elegant contemporary setup with crystal hangings and LED effects",
    image_url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    price: "₹45,000 onwards",
    is_active: true,
    display_order: 2
  },
  // Lighting
  {
    name: "Dynamic LED Backdrop",
    category: "Lighting",
    description: "Programmable LED wall for stage backgrounds",
    image_url: "https://tse2.mm.bing.net/th/id/OIP.yTLhRdw3xUgVkU82r98kwAHaEn?pid=Api&P=0&h=180",
    price: "₹15,000",
    is_active: true,
    display_order: 1
  },
  {
    name: "Entrance Tunnel Lights",
    category: "Lighting",
    description: "Grand fairy light tunnel for guest entry",
    image_url: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800",
    price: "₹8,000",
    is_active: true,
    display_order: 2
  },
  // Drums
  {
    name: "Traditional Chanda Melam",
    category: "Drums",
    description: "Kerala's traditional percussion ensemble (15-25 artists)",
    image_url: "https://tastysnack.in/wp-content/uploads/2022/12/Kerala-Bride-Played-Drum-During-Wedding-Gone-Viral-4-1120x728.jpg",
    price: "₹30,000",
    is_active: true,
    display_order: 1
  },
  // Driving
  {
    name: "Wedding Car Driver",
    category: "Driving Services",
    description: "Professional uniformed driver for the bridal car",
    image_url: "https://tse2.mm.bing.net/th/id/OIP.BekLeG_3xl_3aZb-GfAXOAHaE7?pid=Api&P=0&h=180",
    price: "₹1,500 / day",
    is_active: true,
    display_order: 1
  }
];

const DEFAULT_SETTINGS = [
  { key: "site_title", value: "Anjaneya Services", description: "Website Title" },
  { key: "contact_phone", value: "+91 98765 43210", description: "Contact Phone" },
  { key: "contact_email", value: "info@anjaneyaservices.com", description: "Contact Email" },
  { key: "contact_address", value: "123 Temple Road, Chennai, Tamil Nadu", description: "Business Address" },
  { key: "whatsapp_number", value: "919876543210", description: "WhatsApp Number" },
  { key: "notification_email", value: "admin@anjaneyaservices.com", description: "Notification Email" },
  { key: "about_text", value: "Premium wedding and event solutions since 2010. We specialize in Mandaps, Lighting, and complete event management.", description: "About Section Text" }
];

export const seedAdminRole = async (userId: string) => {
  try {
    const adminRef = doc(db, "user_roles", userId);
    await setDoc(adminRef, {
      role: "admin",
      updated_at: Timestamp.now()
    });
    return { success: true, message: "Admin role granted successfully!" };
  } catch (error: any) {
    console.error("Failed to grant admin role:", error);
    return { success: false, message: error.message };
  }
};

export const seedFirestore = async (adminUserId?: string) => {
  console.log("Starting Firestore seed...");
  
  try {
    // Seed Services
    for (const service of DEFAULT_SERVICES) {
      // Use name as ID for easier lookup or random ID
      const serviceRef = doc(collection(db, "services"));
      await setDoc(serviceRef, {
        ...service,
        created_at: Timestamp.now(),
        updated_at: Timestamp.now()
      });
    }
    console.log("Services seeded successfully.");

    // Seed Site Settings
    for (const setting of DEFAULT_SETTINGS) {
      const settingRef = doc(db, "site_settings", setting.key);
      await setDoc(settingRef, {
        setting_key: setting.key,
        setting_value: setting.value,
        description: setting.description,
        updated_at: Timestamp.now()
      });
    }
    console.log("Site settings seeded successfully.");

    // Optionally seed admin role
    if (adminUserId) {
      await seedAdminRole(adminUserId);
      console.log("Admin role seeded for user:", adminUserId);
    }

    return { success: true, message: "Foundation data seeded successfully!" };
  } catch (error: any) {
    console.error("Seeding failed:", error);
    return { success: false, message: error.message };
  }
};
