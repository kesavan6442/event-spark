import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

interface CategorySettings {
  title: string;
  subtitle: string;
  image: string | null;
}

export const useCategorySettings = (categoryKey: string, defaultTitle: string, defaultSubtitle: string) => {
  const [settings, setSettings] = useState<CategorySettings>({
    title: defaultTitle,
    subtitle: defaultSubtitle,
    image: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const titleDoc = await getDoc(doc(db, "site_settings", `category_${categoryKey}_title`));
        const subtitleDoc = await getDoc(doc(db, "site_settings", `category_${categoryKey}_description`));
        const imageDoc = await getDoc(doc(db, "site_settings", `category_${categoryKey}_image`));

        setSettings({
          title: titleDoc.exists() ? titleDoc.data().setting_value : defaultTitle,
          subtitle: subtitleDoc.exists() ? subtitleDoc.data().setting_value : defaultSubtitle,
          image: imageDoc.exists() ? imageDoc.data().setting_value : null,
        });
      } catch (error) {
        console.error(`Error fetching settings for ${categoryKey}:`, error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [categoryKey, defaultTitle, defaultSubtitle]);

  return { settings, loading };
};
