import { useEffect, useState } from "react";
import { 
  Users, 
  CalendarDays, 
  Sparkles, 
  TrendingUp, 
  Plus,
  ArrowRight,
  Clock,
  BarChart3,
  Calendar
} from "lucide-react";
import { db, getUsersCount, getRecentUsers } from "@/lib/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

const AdminDashboard = ({ onTabChange }: { onTabChange?: (tab: string) => void }) => {
  const [stats, setStats] = useState({
    bookings: 0,
    services: 0,
    activeServices: 0,
    totalUsers: 0,
    recentBookings: [] as any[],
    recentUsers: [] as any[],
    topServices: [] as { name: string, count: number }[],
    chartData: [] as { label: string, value: number }[]
  });
  const [timeFilter, setTimeFilter] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [bookingsSnap, servicesSnap, usersSnap] = await Promise.all([
          getDocs(query(collection(db, "bookings"), orderBy("created_at", "desc"))),
          getDocs(collection(db, "services")),
          getRecentUsers(5)
        ]);
        const usersCount = await getUsersCount();

        const totalBookings = bookingsSnap.size;
        const bookingsData = bookingsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        // Calculate Revenue (Confirmed/Completed)
        let revenue = 0;
        const serviceCounts: Record<string, number> = {};
        let convertedCount = 0;
        const timelineData: Record<string, number> = {};

        bookingsData.forEach((b: any) => {
          const createdAt = b.created_at?.toDate ? b.created_at.toDate() : 
                           (b.created_at?.seconds ? new Date(b.created_at.seconds * 1000) : new Date());
          let label = "";

          if (timeFilter === 'daily') {
            label = createdAt.toLocaleDateString([], { month: 'short', day: 'numeric' });
          } else if (timeFilter === 'weekly') {
            const week = Math.ceil(createdAt.getDate() / 7);
            label = `Week ${week}, ${createdAt.toLocaleDateString([], { month: 'short' })}`;
          } else {
            label = createdAt.toLocaleDateString([], { month: 'long' });
          }

          timelineData[label] = (timelineData[label] || 0) + 1;

          const sName = b.service_name || "General Inquiry";
          serviceCounts[sName] = (sName !== "General Inquiry") ? (serviceCounts[sName] || 0) + 1 : serviceCounts[sName];
        });

        const chartData = Object.entries(timelineData)
          .map(([label, value]) => ({ label, value }))
          .slice(-7); // Last 7 periods

        const topServices = Object.entries(serviceCounts)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        // We already have the sorted bookings and users
        const recent = bookingsData.slice(0, 5);
        const recentUsers = usersSnap;

        setStats({
          bookings: totalBookings,
          services: servicesSnap.size,
          activeServices: servicesSnap.docs.filter(doc => doc.data().is_active).length,
          totalUsers: usersCount,
          recentBookings: recent,
          recentUsers: recentUsers,
          topServices,
          chartData
        });
      } catch (error) {
        console.error("Error fetching admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [timeFilter]);

  const statCards = [
    { label: "Total Bookings", value: stats.bookings, icon: CalendarDays, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Stats</span>
            </div>
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Order Timeline Report */}
      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold flex items-center gap-3 text-gold">
              <BarChart3 className="text-primary" size={24} />
              Order Timeline Report
            </h3>
            <p className="text-sm text-muted-foreground mt-1">Visualization of booking trends over time</p>
          </div>
          <div className="flex bg-muted/50 p-1 rounded-xl border border-border">
            {(['daily', 'weekly', 'monthly'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setTimeFilter(mode)}
                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all ${
                  timeFilter === mode 
                    ? "bg-primary text-white shadow-md" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 px-4 pb-8 border-b border-border/50">
          <AnimatePresence mode="wait">
            <motion.div 
              key={timeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="contents"
            >
              {stats.chartData.map((item, i) => {
                const maxVal = Math.max(...stats.chartData.map(d => d.value), 1);
                const percentage = (item.value / maxVal) * 100;
                
                const colors = [
                  { stroke: "#8b5cf6", bg: "rgba(139, 92, 246, 0.1)" }, // Purple
                  { stroke: "#ec4899", bg: "rgba(236, 72, 153, 0.1)" }, // Pink
                  { stroke: "#06b6d4", bg: "rgba(6, 182, 212, 0.1)" }, // Cyan
                  { stroke: "#f97316", bg: "rgba(249, 115, 22, 0.1)" }, // Orange
                  { stroke: "#10b981", bg: "rgba(16, 185, 129, 0.1)" }, // Emerald
                ];
                const color = colors[i % colors.length];

                // SVG Circle properties
                const radius = 35;
                const circumference = 2 * Math.PI * radius;
                const offset = circumference - (percentage / 100) * circumference;

                return (
                  <motion.div 
                    key={i} 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      {/* Background Track */}
                      <svg className="absolute w-full h-full -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="8"
                          className="text-muted/20"
                        />
                        {/* Progress Circle */}
                        <motion.circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke={color.stroke}
                          strokeWidth="8"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset: offset }}
                          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="flex flex-col items-center">
                        <span className="text-xl font-bold text-foreground leading-none">
                          {item.value}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-bold uppercase mt-1">
                          {Math.round(percentage)}%
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-muted-foreground whitespace-nowrap">
                      {item.label}
                    </span>
                  </motion.div>
                );
              })}
              {stats.chartData.length === 0 && (
                <div className="col-span-full py-20 text-center text-muted-foreground italic w-full">
                  No data for this period yet.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
          <div className="p-6 border-b border-border flex items-center justify-between bg-muted/30">
            <h3 className="font-serif font-bold text-xl flex items-center gap-2">
              <Clock size={20} className="text-primary" />
              Recent Bookings
            </h3>
            <button 
              onClick={() => onTabChange?.("bookings")}
              className="text-sm text-primary font-bold hover:underline"
            >
              View All
            </button>
          </div>
          <div className="divide-y divide-border">
            {stats.recentBookings.length > 0 ? (
              stats.recentBookings.map((booking) => (
                <div key={booking.id} className="p-4 hover:bg-muted/50 transition-colors flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm">{booking.client_name || "Guest User"}</h4>
                    <p className="text-xs text-muted-foreground">{booking.service_name || "General Inquiry"}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-muted-foreground">{new Date(booking.created_at?.seconds * 1000).toLocaleDateString()}</span>
                    <div className="flex items-center gap-1 mt-1">
                      <div className={`w-2 h-2 rounded-full ${booking.status === 'confirmed' ? 'bg-green-500' : 'bg-saffron'}`} />
                      <span className="text-[10px] uppercase font-bold tracking-tighter opacity-70">{booking.status || 'pending'}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-muted-foreground">
                No recent bookings found.
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions & Popularity */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="font-serif font-bold text-xl mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" />
              Service Popularity
            </h3>
            <div className="space-y-4">
              {stats.topServices.map((service, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium truncate max-w-[150px]">{service.name}</span>
                    <span className="text-muted-foreground">{service.count} bookings</span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(service.count / stats.bookings) * 100}%` }}
                      className="h-full bg-gradient-gold" 
                    />
                  </div>
                </div>
              ))}
              {stats.topServices.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No data yet.</p>
              )}
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="font-serif font-bold text-xl mb-6 flex items-center gap-2">
              <Users size={20} className="text-primary" />
              Recent New Users
            </h3>
            <div className="space-y-4">
              {stats.recentUsers.length > 0 ? (
                stats.recentUsers.map((user, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded-xl transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {user.full_name?.charAt(0) || "U"}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{user.full_name || "New User"}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{user.email}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No recent signups.</p>
              )}
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm bg-gradient-to-br from-card to-primary/5">
            <h3 className="font-serif font-bold text-xl mb-6">Quick Actions</h3>
            <div className="space-y-4">
              <button 
                onClick={() => onTabChange?.("services")}
                className="w-full flex items-center justify-between p-4 bg-primary text-white rounded-xl font-bold hover:scale-[1.02] transition-all shadow-glow"
              >
                <span>Add New Service</span>
                <Plus size={20} />
              </button>
              <button 
                onClick={() => onTabChange?.("bookings")}
                className="w-full flex items-center justify-between p-4 bg-secondary/10 border border-secondary/20 text-secondary-foreground rounded-xl font-bold hover:bg-secondary/20 transition-all"
              >
                <span>View All Inquiries</span>
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => onTabChange?.("settings")}
                className="w-full flex items-center justify-between p-4 bg-muted border border-border text-foreground rounded-xl font-bold hover:bg-border transition-all"
              >
                <span>Configure Settings</span>
                <Plus size={20} />
              </button>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
