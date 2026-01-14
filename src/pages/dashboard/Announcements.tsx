import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Plus, Search, Clock, Eye, EyeOff, Edit2, Trash2, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface Announcement {
  id: string;
  title: string;
  content: string;
  category: "general" | "event" | "sermon" | "urgent";
  visibility: "public" | "church" | "private";
  author: string;
  date: string;
  views: number;
}

const mockAnnouncements: Announcement[] = [
  { id: "1", title: "Sunday Service Time Change", content: "Please note that starting next week, our Sunday service will begin at 9:30 AM instead of 9:00 AM. This change is to accommodate more fellowship time before the service.", category: "general", visibility: "public", author: "Pastor John", date: "2024-01-14", views: 245 },
  { id: "2", title: "Youth Conference Registration Open", content: "Registration for the annual East Africa Youth Conference is now open! Early bird discount available until January 31st. Don't miss this opportunity to connect with young believers from across the region.", category: "event", visibility: "public", author: "Brother James", date: "2024-01-13", views: 189 },
  { id: "3", title: "New Sermon Series: Faith in Action", content: "Join us for our new sermon series starting this Sunday. We'll explore how to put our faith into action in our daily lives, families, and communities.", category: "sermon", visibility: "public", author: "Pastor John", date: "2024-01-12", views: 312 },
  { id: "4", title: "Urgent: Prayer Request for Pastor's Family", content: "Please keep Pastor John's family in your prayers as his mother is undergoing surgery this week. We believe in the power of collective prayer.", category: "urgent", visibility: "church", author: "Deacon Peter", date: "2024-01-11", views: 156 },
  { id: "5", title: "Church Building Fund Update", content: "We're excited to share that we've reached 60% of our building fund goal! Thank you for your generous contributions. Let's continue to trust God for the remaining 40%.", category: "general", visibility: "church", author: "Church Admin", date: "2024-01-10", views: 98 },
];

const categoryColors: Record<string, string> = {
  general: "bg-blue-500/10 text-blue-600",
  event: "bg-green-500/10 text-green-600",
  sermon: "bg-purple-500/10 text-purple-600",
  urgent: "bg-red-500/10 text-red-600",
};

const visibilityIcons: Record<string, typeof Eye> = {
  public: Eye,
  church: Eye,
  private: EyeOff,
};

const Announcements = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    content: "",
    category: "general",
    visibility: "church",
  });

  const filteredAnnouncements = mockAnnouncements.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || a.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreate = () => {
    toast({ title: "Announcement Created!", description: "Your announcement has been published" });
    setShowCreateForm(false);
    setNewAnnouncement({ title: "", content: "", category: "general", visibility: "church" });
  };

  const handleShare = (announcement: Announcement) => {
    const text = `📢 ${announcement.title}\n\n${announcement.content}\n\n- ${announcement.author}, Gospel Across The Nations`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Announcements</h1>
          <p className="text-muted-foreground">Stay updated with church news and events</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="w-4 h-4 mr-2" />
          New Announcement
        </Button>
      </motion.div>

      {/* Create Form */}
      {showCreateForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Create Announcement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Announcement Title"
                value={newAnnouncement.title}
                onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
              />
              <Textarea
                placeholder="Write your announcement here..."
                rows={4}
                value={newAnnouncement.content}
                onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
              />
              <div className="flex flex-wrap gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <select
                    value={newAnnouncement.category}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, category: e.target.value })}
                    className="h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
                  >
                    <option value="general">General</option>
                    <option value="event">Event</option>
                    <option value="sermon">Sermon</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Visibility</label>
                  <select
                    value={newAnnouncement.visibility}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, visibility: e.target.value })}
                    className="h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
                  >
                    <option value="public">Public</option>
                    <option value="church">Church Only</option>
                    <option value="private">Private</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreate}>Publish</Button>
                <Button variant="outline" onClick={() => setShowCreateForm(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search announcements..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["all", "general", "event", "sermon", "urgent"].map((cat) => (
            <Button
              key={cat}
              variant={filterCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Button>
          ))}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Announcements List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-4"
        >
          {filteredAnnouncements.map((announcement, i) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedAnnouncement?.id === announcement.id ? "ring-2 ring-primary" : ""
                } ${announcement.category === "urgent" ? "border-red-500/50" : ""}`}
                onClick={() => setSelectedAnnouncement(announcement)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${categoryColors[announcement.category]}`}>
                      <Bell className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[announcement.category]}`}>
                          {announcement.category === "urgent" ? "🔴 " : ""}{announcement.category.charAt(0).toUpperCase() + announcement.category.slice(1)}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          {announcement.visibility === "public" ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          {announcement.visibility}
                        </span>
                      </div>
                      <h3 className="font-semibold text-foreground mt-2">{announcement.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{announcement.content}</p>
                      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                        <span>{announcement.author}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(announcement.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {announcement.views} views
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Announcement Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedAnnouncement ? (
                <div className="space-y-4">
                  <div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[selectedAnnouncement.category]}`}>
                      {selectedAnnouncement.category.charAt(0).toUpperCase() + selectedAnnouncement.category.slice(1)}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-foreground mt-2">{selectedAnnouncement.title}</h3>
                  </div>
                  
                  <p className="text-foreground leading-relaxed">{selectedAnnouncement.content}</p>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>By {selectedAnnouncement.author}</p>
                    <p className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {new Date(selectedAnnouncement.date).toLocaleDateString("en-US", { 
                        weekday: "long", 
                        year: "numeric", 
                        month: "long", 
                        day: "numeric" 
                      })}
                    </p>
                    <p className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {selectedAnnouncement.views} views
                    </p>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1" onClick={() => handleShare(selectedAnnouncement)}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="icon">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select an announcement to view</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Announcements;
