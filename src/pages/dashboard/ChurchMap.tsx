import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search, Church, Users, Phone, Mail, MessageSquare, Navigation } from "lucide-react";
import { motion } from "framer-motion";

interface ChurchLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  members: number;
  pastor: string;
  phone: string;
  email: string;
  lat: number;
  lng: number;
}

const mockChurches: ChurchLocation[] = [
  { id: "1", name: "Grace Chapel Kathwana", address: "Main Street, Kathwana", city: "Kathwana", country: "Kenya", members: 350, pastor: "Pastor John Mwangi", phone: "+254 712 345 678", email: "info@gracechapel.org", lat: -0.4167, lng: 37.8667 },
  { id: "2", name: "Faith Assembly Nairobi", address: "Kenyatta Avenue", city: "Nairobi", country: "Kenya", members: 1200, pastor: "Pastor David Otieno", phone: "+254 723 456 789", email: "info@faithassembly.org", lat: -1.2921, lng: 36.8219 },
  { id: "3", name: "Living Waters Mombasa", address: "Digo Road", city: "Mombasa", country: "Kenya", members: 450, pastor: "Pastor Peter Kamau", phone: "+254 734 567 890", email: "info@livingwaters.org", lat: -4.0435, lng: 39.6682 },
  { id: "4", name: "New Life Church Kampala", address: "Kampala Road", city: "Kampala", country: "Uganda", members: 800, pastor: "Pastor Moses Okello", phone: "+256 712 345 678", email: "info@newlife.org", lat: 0.3476, lng: 32.5825 },
  { id: "5", name: "Mount Zion Dar es Salaam", address: "Uhuru Street", city: "Dar es Salaam", country: "Tanzania", members: 600, pastor: "Pastor Emmanuel Mwakasege", phone: "+255 712 345 678", email: "info@mountzion.org", lat: -6.7924, lng: 39.2083 },
  { id: "6", name: "Bethel Church Kigali", address: "KG 5 Ave", city: "Kigali", country: "Rwanda", members: 280, pastor: "Pastor Jean Bosco", phone: "+250 712 345 678", email: "info@bethel.org", lat: -1.9403, lng: 29.8739 },
  { id: "7", name: "Hope Church Bujumbura", address: "Avenue de l'Uprona", city: "Bujumbura", country: "Burundi", members: 180, pastor: "Pastor Pierre Ndayisaba", phone: "+257 712 345 678", email: "info@hopechurch.org", lat: -3.3614, lng: 29.3599 },
];

const countryColors: Record<string, string> = {
  Kenya: "bg-green-500/10 text-green-600",
  Uganda: "bg-yellow-500/10 text-yellow-600",
  Tanzania: "bg-blue-500/10 text-blue-600",
  Rwanda: "bg-cyan-500/10 text-cyan-600",
  Burundi: "bg-rose-500/10 text-rose-600",
};

const ChurchMap = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCountry, setFilterCountry] = useState<string>("all");
  const [selectedChurch, setSelectedChurch] = useState<ChurchLocation | null>(mockChurches[0]);

  const filteredChurches = mockChurches.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = filterCountry === "all" || c.country === filterCountry;
    return matchesSearch && matchesCountry;
  });

  const countries = [...new Set(mockChurches.map((c) => c.country))];
  const totalMembers = mockChurches.reduce((sum, c) => sum + c.members, 0);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Church Map</h1>
        <p className="text-muted-foreground">Explore churches across East Africa</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-4"
      >
        {countries.map((country) => {
          const count = mockChurches.filter(c => c.country === country).length;
          return (
            <Card key={country} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterCountry(country)}>
              <CardContent className="p-4 text-center">
                <p className={`text-2xl font-bold ${countryColors[country]?.split(" ")[1] || "text-primary"}`}>{count}</p>
                <p className="text-sm text-muted-foreground">{country}</p>
              </CardContent>
            </Card>
          );
        })}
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
            placeholder="Search churches..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={filterCountry}
          onChange={(e) => setFilterCountry(e.target.value)}
          className="h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
        >
          <option value="all">All Countries</option>
          {countries.map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="h-[500px] overflow-hidden">
            <CardContent className="p-0 h-full relative">
              {/* Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-lg font-medium text-foreground mb-2">Interactive Map Coming Soon</p>
                  <p className="text-muted-foreground text-sm max-w-md">
                    A fully interactive map with church locations across East Africa will be displayed here.
                    For now, browse churches from the list on the right.
                  </p>
                </div>
              </div>

              {/* Church Pins Preview */}
              <div className="absolute inset-0 pointer-events-none">
                {filteredChurches.map((church, i) => (
                  <motion.div
                    key={church.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 * i }}
                    className={`absolute w-8 h-8 rounded-full flex items-center justify-center shadow-lg pointer-events-auto cursor-pointer transition-transform hover:scale-125 ${
                      selectedChurch?.id === church.id ? "bg-primary scale-125" : "bg-primary/80"
                    }`}
                    style={{
                      left: `${20 + (i % 4) * 20}%`,
                      top: `${20 + Math.floor(i / 4) * 30}%`,
                    }}
                    onClick={() => setSelectedChurch(church)}
                  >
                    <Church className="w-4 h-4 text-primary-foreground" />
                  </motion.div>
                ))}
              </div>

              {/* Stats Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-4">
                <div className="bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-2xl font-bold text-primary">{mockChurches.length}</p>
                  <p className="text-xs text-muted-foreground">Churches</p>
                </div>
                <div className="bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-2xl font-bold text-primary">{totalMembers.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Total Members</p>
                </div>
                <div className="bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-2xl font-bold text-primary">{countries.length}</p>
                  <p className="text-xs text-muted-foreground">Countries</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Churches List */}
          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            {filteredChurches.slice(0, 4).map((church) => (
              <Card 
                key={church.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedChurch?.id === church.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedChurch(church)}
              >
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Church className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{church.name}</p>
                    <p className="text-xs text-muted-foreground">{church.city}, {church.country}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${countryColors[church.country]}`}>
                    {church.members}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Church Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Church className="w-5 h-5 text-primary" />
                Church Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedChurch ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center mx-auto">
                      <Church className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mt-3">{selectedChurch.name}</h3>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${countryColors[selectedChurch.country]}`}>
                      {selectedChurch.country}
                    </span>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {selectedChurch.address}, {selectedChurch.city}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      {selectedChurch.members} members
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      {selectedChurch.pastor}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Phone className="w-4 h-4 text-primary" />
                      {selectedChurch.phone}
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Mail className="w-4 h-4 text-primary" />
                      {selectedChurch.email}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Navigation className="w-4 h-4 mr-2" />
                      Directions
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select a church to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ChurchMap;
