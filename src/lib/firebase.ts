import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, getDocs, doc, getDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBvan-Za0RcCzN8bYz1SqCyFtLUgajwOds",
  authDomain: "anjaneya-service.firebaseapp.com",
  projectId: "anjaneya-service",
  storageBucket: "anjaneya-service.firebasestorage.app",
  messagingSenderId: "206421897862",
  appId: "1:206421897862:web:a9e29e8ef45650e2421707",
  measurementId: "G-Z5WBVJB6T1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// --- Types ---

export interface Service {
  id: string;
  name: string;
  description: string;
  price?: string | number;
  category?: string;
  image?: string;
  image_url?: string;
  is_active?: boolean;
  display_order?: number;
  [key: string]: unknown;
}

export interface CategorySettings {
  title: string;
  subtitle: string;
  image?: string;
  [key: string]: unknown;
}

// --- Firestore helpers ---

/** Fetch all services from the "services" collection */
export async function getServices(): Promise<Service[]> {
  try {
    const snap = await getDocs(collection(db, "services"));
    return snap.docs.map((d) => {
      const data = d.data();
      return { 
        id: d.id, 
        ...data,
        // Ensure 'image' exists for components expecting it
        image: data.image_url || data.image || "" 
      } as Service;
    });
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

/** Fetch site settings from the "site_settings" collection */
export async function getCategorySettings(categoryKey: string): Promise<CategorySettings | null> {
  try {
    const settingsRef = collection(db, "site_settings");
    // Keys are like category_main_title, category_main_description, etc.
    const titleSnap = await getDoc(doc(settingsRef, `category_${categoryKey}_title`));
    const subtitleSnap = await getDoc(doc(settingsRef, `category_${categoryKey}_description`));
    const imageSnap = await getDoc(doc(settingsRef, `category_${categoryKey}_image`));

    if (!titleSnap.exists() && !subtitleSnap.exists() && !imageSnap.exists()) return null;

    return {
      title: titleSnap.exists() ? titleSnap.data().setting_value : "",
      subtitle: subtitleSnap.exists() ? subtitleSnap.data().setting_value : "",
      image: imageSnap.exists() ? imageSnap.data().setting_value : undefined,
    } as CategorySettings;
  } catch (error) {
    console.error("Error fetching category settings:", error);
    return null;
  }
}

/** Fetch total user count from "users" collection */
export async function getUsersCount(): Promise<number> {
  const { getCountFromServer } = await import("firebase/firestore");
  try {
    const coll = collection(db, "users");
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
  } catch (error) {
    console.error("Error fetching users count:", error);
    return 0;
  }
}

/** Fetch recent users for analytics */
export async function getRecentUsers(limitCount = 5): Promise<any[]> {
  const { query, orderBy, limit } = await import("firebase/firestore");
  try {
    const q = query(collection(db, "users"), orderBy("created_at", "desc"), limit(limitCount));
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching recent users:", error);
    return [];
  }
}
