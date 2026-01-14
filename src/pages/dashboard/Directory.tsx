import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Users, Search, Mail, Phone, MapPin, MessageSquare, Church } from "lucide-react";
import { motion } from "framer-motion";

interface Member {
  id: string;
  name: string;
  role: string;
  churchName: string;
  location: string;
  email: string;
  phone: string;
  avatar: string;
  status: "active" | "pending";
}

const mockMembers: Member[] = [
  { id: "1", name: "Pastor John Mwangi", role: "Senior Pastor", churchName: "Grace Chapel", location: "Nairobi, Kenya", email: "john@grace.org", phone: "+254 712 345 678", avatar: "J", status: "active" },
  { id: "2", name: "Sister Mary Akinyi", role: "Worship Leader", churchName: "Faith Assembly", location: "Mombasa, Kenya", email: "mary@faith.org", phone: "+254 723 456 789", avatar: "M", status: "active" },
  { id: "3", name: "Deacon Peter Otieno", role: "Church Elder", churchName: "Living Waters", location: "Kisumu, Kenya", email: "peter@living.org", phone: "+254 734 567 890", avatar: "P", status: "active" },
  { id: "4", name: "Brother James Kamau", role: "Youth Pastor", churchName: "New Life Church", location: "Nakuru, Kenya", email: "james@newlife.org", phone: "+254 745 678 901", avatar: "J", status: "active" },
  { id: "5", name: "Sister Grace Wanjiku", role: "Member", churchName: "Bethel Church", location: "Eldoret, Kenya", email: "grace@bethel.org", phone: "+254 756 789 012", avatar: "G", status: "pending" },
  { id: "6", name: "Pastor David Omondi", role: "Associate Pastor", churchName: "Mount Zion", location: "Kampala, Uganda", email: "david@mountzion.org", phone: "+256 712 345 678", avatar: "D", status: "active" },
  { id: "7", name: "Sister Ruth Nyambura", role: "Children's Minister", churchName: "Grace Chapel", location: "Nairobi, Kenya", email: "ruth@grace.org", phone: "+254 767 890 123", avatar: "R", status: "active" },
  { id: "8", name: "Brother Thomas Mutua", role: "Deacon", churchName: "Faith Assembly", location: "Dar es Salaam, Tanzania", email: "thomas@faith.org", phone: "+255 712 345 678", avatar: "T", status: "active" },
];

const roleColors: Record<string, string> = {
  "Senior Pastor": "bg-amber-500/10 text-amber-600",
  "Associate Pastor": "bg-amber-500/10 text-amber-600",
  "Youth Pastor": "bg-purple-500/10 text-purple-600",
  "Worship Leader": "bg-blue-500/10 text-blue-600",
  "Church Elder": "bg-green-500/10 text-green-600",
  "Deacon": "bg-green-500/10 text-green-600",
  "Children's Minister": "bg-pink-500/10 text-pink-600",
  "Member": "bg-gray-500/10 text-gray-600",
};

const Directory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const filteredMembers = mockMembers.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.churchName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || m.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const uniqueRoles = [...new Set(mockMembers.map((m) => m.role))];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Church Directory</h1>
        <p className="text-muted-foreground">Connect with believers across East Africa</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Total Members", value: "3,842", icon: Users },
          { label: "Churches", value: "247", icon: Church },
          { label: "Countries", value: "5", icon: MapPin },
          { label: "Pending Approval", value: "12", icon: Users },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, church, or location..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
        >
          <option value="all">All Roles</option>
          {uniqueRoles.map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Members Grid */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            {filteredMembers.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <Card 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedMember?.id === member.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedMember(member)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center text-primary-foreground font-semibold text-lg">
                        {member.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground truncate">{member.name}</h3>
                          {member.status === "pending" && (
                            <span className="px-1.5 py-0.5 text-xs bg-yellow-500/10 text-yellow-600 rounded">
                              Pending
                            </span>
                          )}
                        </div>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${roleColors[member.role] || "bg-gray-500/10 text-gray-600"}`}>
                          {member.role}
                        </span>
                        <p className="text-sm text-muted-foreground mt-1 truncate">{member.churchName}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {member.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Member Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Member Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMember ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center text-primary-foreground font-bold text-2xl mx-auto">
                      {selectedMember.avatar}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mt-3">{selectedMember.name}</h3>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${roleColors[selectedMember.role]}`}>
                      {selectedMember.role}
                    </span>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-foreground">
                      <Church className="w-4 h-4 text-primary" />
                      {selectedMember.churchName}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {selectedMember.location}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Mail className="w-4 h-4 text-primary" />
                      {selectedMember.email}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Phone className="w-4 h-4 text-primary" />
                      {selectedMember.phone}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select a member to view profile</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Directory;
