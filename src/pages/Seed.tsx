import { useState } from "react";
import { Database, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { seedFirestore } from "@/lib/seed";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

const Seed = () => {
  const { user } = useAuth();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSeed = async () => {
    setStatus("loading");
    // Pass user UID to grant admin role during seed if logged in
    const result = await seedFirestore(user?.uid);
    if (result.success) {
      setStatus("success");
      setMessage(result.message);
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-rosy/20 p-4">
      <Card className="max-w-md w-full shadow-2xl border-saffron/20">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Database className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-serif">Database Seeding</CardTitle>
          <CardDescription>
            Populate your new Firebase project with essential categories, services, and site settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {status === "idle" && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg text-sm text-amber-800">
                <p className="font-semibold mb-1">Warning:</p>
                <p>This will add default services to your "services" collection and set up initial site settings. It will not delete existing data but may duplicate services if run multiple times.</p>
              </div>
              <Button onClick={handleSeed} className="w-full py-6 text-lg" size="lg">
                Seed Initial Data
              </Button>
            </div>
          )}

          {status === "loading" && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Populating Firestore...</p>
            </div>
          )}

          {status === "success" && (
            <div className="text-center py-4 space-y-4">
              <div className="flex justify-center text-green-500">
                <CheckCircle2 size={64} />
              </div>
              <p className="text-xl font-medium text-foreground">{message}</p>
              <div className="flex flex-col gap-2 mt-4">
                <Button asChild variant="outline">
                  <Link to="/services">View Services</Link>
                </Button>
                <Button asChild>
                  <Link to="/admin">Go to Admin Dashboard</Link>
                </Button>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="text-center py-4 space-y-4">
              <div className="flex justify-center text-destructive">
                <AlertCircle size={64} />
              </div>
              <p className="text-xl font-medium text-foreground">Seed Failed</p>
              <p className="text-sm text-muted-foreground">{message}</p>
              <Button onClick={() => setStatus("idle")} variant="outline" className="w-full">
                Try Again
              </Button>
            </div>
          )}

          <div className="pt-4 border-t text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-2">
              <ArrowLeft size={14} /> Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Seed;
