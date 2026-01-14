import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Video, Plus, Calendar, Clock, Users, Link, Copy, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  host: string;
  participants: number;
  status: "upcoming" | "live" | "ended";
  meetingLink: string;
}

const mockMeetings: Meeting[] = [
  { id: "1", title: "Sunday Service Live Stream", date: "2024-01-14", time: "9:00 AM", duration: "2 hours", host: "Pastor John", participants: 85, status: "upcoming", meetingLink: "https://zoom.us/j/123456789" },
  { id: "2", title: "Youth Bible Study", date: "2024-01-14", time: "6:00 PM", duration: "1 hour", host: "Brother James", participants: 24, status: "upcoming", meetingLink: "https://zoom.us/j/234567890" },
  { id: "3", title: "Leadership Meeting", date: "2024-01-15", time: "7:00 PM", duration: "1.5 hours", host: "Deacon Peter", participants: 12, status: "upcoming", meetingLink: "https://zoom.us/j/345678901" },
  { id: "4", title: "Prayer Warriors Session", date: "2024-01-13", time: "5:00 AM", duration: "1 hour", host: "Sister Mary", participants: 45, status: "ended", meetingLink: "https://zoom.us/j/456789012" },
  { id: "5", title: "Marriage Counseling", date: "2024-01-14", time: "2:00 PM", duration: "45 mins", host: "Pastor John", participants: 4, status: "live", meetingLink: "https://zoom.us/j/567890123" },
];

const statusColors: Record<string, string> = {
  upcoming: "bg-blue-500/10 text-blue-600",
  live: "bg-green-500/10 text-green-600",
  ended: "bg-gray-500/10 text-gray-600",
};

const ZoomMeetings = () => {
  const { toast } = useToast();
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: "",
    date: "",
    time: "",
    duration: "1 hour",
  });

  const filteredMeetings = mockMeetings.filter((m) => {
    return filterStatus === "all" || m.status === filterStatus;
  });

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    toast({ title: "Copied!", description: "Meeting link copied to clipboard" });
  };

  const handleCreateMeeting = () => {
    toast({ title: "Meeting Created!", description: "Your Zoom meeting has been scheduled" });
    setShowCreateForm(false);
    setNewMeeting({ title: "", date: "", time: "", duration: "1 hour" });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Zoom Meetings</h1>
          <p className="text-muted-foreground">Schedule and manage virtual gatherings</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="w-4 h-4 mr-2" />
          New Meeting
        </Button>
      </motion.div>

      {/* Create Meeting Form */}
      {showCreateForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Schedule New Meeting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Meeting Title</label>
                  <Input
                    placeholder="e.g., Sunday Service Live Stream"
                    value={newMeeting.title}
                    onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Duration</label>
                  <select
                    value={newMeeting.duration}
                    onChange={(e) => setNewMeeting({ ...newMeeting, duration: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
                  >
                    <option value="30 mins">30 minutes</option>
                    <option value="45 mins">45 minutes</option>
                    <option value="1 hour">1 hour</option>
                    <option value="1.5 hours">1.5 hours</option>
                    <option value="2 hours">2 hours</option>
                    <option value="3 hours">3 hours</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Date</label>
                  <Input
                    type="date"
                    value={newMeeting.date}
                    onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Time</label>
                  <Input
                    type="time"
                    value={newMeeting.time}
                    onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreateMeeting}>Create Meeting</Button>
                <Button variant="outline" onClick={() => setShowCreateForm(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Upcoming", value: mockMeetings.filter(m => m.status === "upcoming").length, color: "text-blue-600" },
          { label: "Live Now", value: mockMeetings.filter(m => m.status === "live").length, color: "text-green-600" },
          { label: "This Week", value: "8", color: "text-purple-600" },
          { label: "Total Participants", value: "156", color: "text-amber-600" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-4 text-center">
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-2"
      >
        {["all", "live", "upcoming", "ended"].map((status) => (
          <Button
            key={status}
            variant={filterStatus === status ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Button>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Meetings List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 space-y-4"
        >
          {filteredMeetings.map((meeting, i) => (
            <motion.div
              key={meeting.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedMeeting?.id === meeting.id ? "ring-2 ring-primary" : ""
                } ${meeting.status === "live" ? "border-green-500/50" : ""}`}
                onClick={() => setSelectedMeeting(meeting)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      meeting.status === "live" ? "bg-green-500/10" : "bg-primary/10"
                    }`}>
                      <Video className={`w-6 h-6 ${meeting.status === "live" ? "text-green-600" : "text-primary"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground truncate">{meeting.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[meeting.status]}`}>
                          {meeting.status === "live" ? "🔴 Live" : meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(meeting.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {meeting.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {meeting.participants}
                        </span>
                      </div>
                    </div>
                    {meeting.status === "live" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        Join Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Meeting Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="w-5 h-5 text-primary" />
                Meeting Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMeeting ? (
                <div className="space-y-4">
                  <div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[selectedMeeting.status]}`}>
                      {selectedMeeting.status === "live" ? "🔴 Live Now" : selectedMeeting.status.charAt(0).toUpperCase() + selectedMeeting.status.slice(1)}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-foreground mt-2">{selectedMeeting.title}</h3>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {new Date(selectedMeeting.date).toLocaleDateString("en-US", { 
                        weekday: "long", 
                        year: "numeric", 
                        month: "long", 
                        day: "numeric" 
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      {selectedMeeting.time} ({selectedMeeting.duration})
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      Host: {selectedMeeting.host}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      {selectedMeeting.participants} participants
                    </div>
                  </div>

                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">Meeting Link</p>
                    <div className="flex items-center gap-2">
                      <Input
                        value={selectedMeeting.meetingLink}
                        readOnly
                        className="text-xs"
                      />
                      <Button size="icon" variant="outline" onClick={() => copyLink(selectedMeeting.meetingLink)}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    {selectedMeeting.status !== "ended" && (
                      <Button className="flex-1" onClick={() => window.open(selectedMeeting.meetingLink, "_blank")}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {selectedMeeting.status === "live" ? "Join Now" : "Open Link"}
                      </Button>
                    )}
                    <Button variant="outline" className="flex-1" onClick={() => copyLink(selectedMeeting.meetingLink)}>
                      <Link className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Video className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select a meeting to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ZoomMeetings;
