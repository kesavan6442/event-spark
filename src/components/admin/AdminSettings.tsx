import { useState, useEffect } from "react";
import { Save, RefreshCw } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, doc, setDoc, query, orderBy, Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Setting {
  id: string;
  setting_key: string;
  setting_value: string | null;
  description: string | null;
}

const settingLabels: Record<string, { label: string; type: "text" | "textarea" | "tel" | "email"; description?: string }> = {
  site_title: { label: "Website Title", type: "text" },
  contact_phone: { label: "Contact Phone", type: "tel" },
  contact_email: { label: "Contact Email", type: "email" },
  contact_address: { label: "Business Address", type: "textarea" },
  whatsapp_number: { label: "WhatsApp Number", type: "tel" },
  about_text: { label: "About Section Text", type: "textarea" },
  notification_email: { label: "Notification Email", type: "email", description: "Email address to receive booking notifications" },
  notification_whatsapp: { label: "Notification WhatsApp", type: "tel", description: "WhatsApp number to receive booking alerts (with country code, e.g., 919876543210)" },
};

const AdminSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const settingsRef = collection(db, "site_settings");
      // Order by key and fetch all settings
      const q = query(settingsRef, orderBy("setting_key"));
      const querySnapshot = await getDocs(q);
      
      const allData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Setting[];

      // Filter out category-specific settings because they are managed in the Categories tab
      const generalSettings = allData.filter(setting => !setting.setting_key.startsWith("category_"));
      
      // Ensure all settings defined in settingLabels are present at least as empty strings
      const initialData: Record<string, string> = {};
      Object.keys(settingLabels).forEach(key => {
        initialData[key] = "";
      });

      // Merge with data from Firestore
      generalSettings.forEach((setting) => {
        initialData[setting.setting_key] = setting.setting_value || "";
      });

      // Create a list of settings to display: labels first, then anything else from DB
      const displaySettings: Setting[] = [];
      const usedKeys = new Set<string>();

      // 1. Add settings defined in settingLabels first (in order)
      Object.entries(settingLabels).forEach(([key, config]) => {
        const found = generalSettings.find(s => s.setting_key === key);
        displaySettings.push({
          id: found?.id || key,
          setting_key: key,
          setting_value: initialData[key],
          description: config.description || found?.description || null
        });
        usedKeys.add(key);
      });

      // 2. Add any other general settings found in DB
      generalSettings.forEach(s => {
        if (!usedKeys.has(s.setting_key)) {
          displaySettings.push(s);
          usedKeys.add(s.setting_key);
        }
      });

      setSettings(displaySettings);
      setFormData(initialData);
    } catch (error: any) {
      toast({
        title: "Error fetching settings",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatePromises = Object.entries(formData).map(([key, value]) => {
        const settingRef = doc(db, "site_settings", key);
        return setDoc(settingRef, {
          setting_value: value,
          updated_at: Timestamp.now()
        }, { merge: true });
      });

      await Promise.all(updatePromises);

      toast({
        title: "Settings Saved",
        description: "All settings have been updated successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error saving settings",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Website Settings</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchSettings} className="flex items-center gap-2">
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
            <Save size={16} />
            {saving ? "Saving..." : "Save All"}
          </Button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm p-6">
        <div className="grid gap-6">
          {settings.map((setting) => {
            const config = settingLabels[setting.setting_key] || {
              label: setting.setting_key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
              type: "text" as const,
            };

            return (
              <div key={setting.id}>
                <label className="text-sm font-medium mb-2 block">
                  {config.label}
                </label>
                {setting.description && (
                  <p className="text-xs text-muted-foreground mb-2">{setting.description}</p>
                )}
                {config.type === "textarea" ? (
                  <Textarea
                    value={formData[setting.setting_key] || ""}
                    onChange={(e) => handleChange(setting.setting_key, e.target.value)}
                    placeholder={`Enter ${config.label.toLowerCase()}`}
                    rows={3}
                  />
                ) : (
                  <Input
                    type={config.type}
                    value={formData[setting.setting_key] || ""}
                    onChange={(e) => handleChange(setting.setting_key, e.target.value)}
                    placeholder={`Enter ${config.label.toLowerCase()}`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {settings.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No settings found. Settings will appear here once configured.
          </p>
        )}
      </div>
    </>
  );
};

export default AdminSettings;
