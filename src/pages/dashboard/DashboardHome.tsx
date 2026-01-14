import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { 
  BookOpen, 
  Calendar, 
  Users, 
  Church,
  Video,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const DashboardHome = () => {
  const { user } = useAuth();

  const stats = [
    { label: "Churches Connected", value: "247", icon: Church },
    { label: "Active Members", value: "3,842", icon: Users },
    { label: "Verses Shared", value: "12.5K", icon: BookOpen },
    { label: "Events This Week", value: "18", icon: Calendar },
  ];

  const upcomingEvents = [
    { title: "Sunday Service", time: "9:00 AM", location: "Main Sanctuary" },
    { title: "Youth Fellowship", time: "4:00 PM", location: "Youth Hall" },
    { title: "Prayer Meeting", time: "7:00 PM", location: "Chapel" },
  ];

  const quickActions = [
    { icon: Video, label: "Start Zoom Meeting", color: "bg-blue-500/10 text-blue-600", path: "/dashboard/zoom" },
    { icon: MessageSquare, label: "New Announcement", color: "bg-green-500/10 text-green-600", path: "/dashboard/announcements" },
    { icon: Calendar, label: "Schedule Event", color: "bg-purple-500/10 text-purple-600", path: "/dashboard/events" },
    { icon: Users, label: "View Directory", color: "bg-orange-500/10 text-orange-600", path: "/dashboard/directory" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-gold rounded-2xl p-6 text-primary-foreground"
      >
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">
          Welcome back, {user?.fullName}!
        </h2>
        <p className="opacity-90">
          {user?.churchLocation} • {user?.role === "admin" ? "Church Administrator" : "Member"}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Quick Bible Verse */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Today's Verse
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm text-muted-foreground mb-2">John 3:16 (NKJV)</p>
                <p className="font-serif text-lg text-foreground leading-relaxed">
                  "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life."
                </p>
              </div>
              <Link to="/dashboard/bible">
                <Button variant="default" className="w-full">
                  Open Bible Typing
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.map((event, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                    <span className="text-xs text-primary font-medium">TODAY</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{event.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {event.time} • {event.location}
                    </p>
                  </div>
                </div>
              ))}
              <Link to="/dashboard/events">
                <Button variant="outline" className="w-full">
                  View All Events
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action, i) => (
              <Link key={i} to={action.path}>
                <button
                  className="w-full flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-foreground text-center">{action.label}</span>
                </button>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardHome;
