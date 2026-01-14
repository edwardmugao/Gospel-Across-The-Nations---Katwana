import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Plus, Users, Filter } from "lucide-react";
import { motion } from "framer-motion";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "service" | "seminar" | "conference" | "fellowship" | "prayer";
  attendees: number;
  description: string;
}

const mockEvents: Event[] = [
  { id: "1", title: "Sunday Service", date: "2024-01-14", time: "9:00 AM", location: "Main Sanctuary", type: "service", attendees: 150, description: "Weekly worship service with praise and sermon." },
  { id: "2", title: "Youth Fellowship", date: "2024-01-14", time: "4:00 PM", location: "Youth Hall", type: "fellowship", attendees: 45, description: "Young adults gathering for worship and discussion." },
  { id: "3", title: "Prayer Meeting", date: "2024-01-15", time: "7:00 PM", location: "Chapel", type: "prayer", attendees: 30, description: "Weekly intercessory prayer session." },
  { id: "4", title: "Marriage Seminar", date: "2024-01-20", time: "10:00 AM", location: "Conference Room", type: "seminar", attendees: 60, description: "Building stronger marriages through faith." },
  { id: "5", title: "East Africa Gospel Conference", date: "2024-02-10", time: "8:00 AM", location: "Kathwana Stadium", type: "conference", attendees: 500, description: "Annual gathering of churches from across East Africa." },
  { id: "6", title: "Women's Bible Study", date: "2024-01-17", time: "2:00 PM", location: "Fellowship Hall", type: "fellowship", attendees: 25, description: "In-depth study of the Book of Ruth." },
];

const typeColors: Record<string, string> = {
  service: "bg-blue-500/10 text-blue-600",
  seminar: "bg-purple-500/10 text-purple-600",
  conference: "bg-amber-500/10 text-amber-600",
  fellowship: "bg-green-500/10 text-green-600",
  prayer: "bg-rose-500/10 text-rose-600",
};

const Events = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filteredEvents = mockEvents.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || e.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Events & Calendar</h1>
          <p className="text-muted-foreground">Manage church services, seminars, and conferences</p>
        </div>
        <Button className="w-fit">
          <Plus className="w-4 h-4 mr-2" />
          Create Event
        </Button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
        >
          <option value="all">All Types</option>
          <option value="service">Services</option>
          <option value="seminar">Seminars</option>
          <option value="conference">Conferences</option>
          <option value="fellowship">Fellowship</option>
          <option value="prayer">Prayer</option>
        </select>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Events List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-4"
        >
          {filteredEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedEvent?.id === event.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedEvent(event)}
              >
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex flex-col items-center justify-center">
                      <span className="text-xs text-primary font-medium">
                        {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      <span className="text-2xl font-bold text-primary">
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-foreground">{event.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColors[event.type]}`}>
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {event.attendees} attending
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Event Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Event Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedEvent ? (
                <div className="space-y-4">
                  <div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColors[selectedEvent.type]}`}>
                      {selectedEvent.type.charAt(0).toUpperCase() + selectedEvent.type.slice(1)}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-foreground mt-2">{selectedEvent.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground">{selectedEvent.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {new Date(selectedEvent.date).toLocaleDateString("en-US", { 
                        weekday: "long", 
                        year: "numeric", 
                        month: "long", 
                        day: "numeric" 
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      {selectedEvent.time}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {selectedEvent.location}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      {selectedEvent.attendees} people attending
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">Register</Button>
                    <Button variant="outline" className="flex-1">Share</Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select an event to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Events;
