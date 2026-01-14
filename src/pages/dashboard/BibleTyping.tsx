import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookOpen, Share2, Copy, Search, Maximize2, Minimize2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const bibleVerses = [
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all things through Christ who strengthens me." },
  { book: "Psalm", chapter: 23, verse: 1, text: "The Lord is my shepherd; I shall not want." },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
  { book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the Lord with all your heart and lean not on your own understanding." },
  { book: "Isaiah", chapter: 41, verse: 10, text: "So do not fear, for I am with you; do not be dismayed, for I am your God." },
  { book: "Matthew", chapter: 28, verse: 19, text: "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit." },
];

const BibleTyping = () => {
  const { toast } = useToast();
  const [typedText, setTypedText] = useState("");
  const [selectedVerse, setSelectedVerse] = useState(bibleVerses[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [bibleVersion, setBibleVersion] = useState("NKJV");
  const [language, setLanguage] = useState("English");
  const [displayMode, setDisplayMode] = useState<"normal" | "fullscreen">("normal");

  const filteredVerses = bibleVerses.filter(
    (v) =>
      v.book.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopy = () => {
    const textToCopy = `${selectedVerse.book} ${selectedVerse.chapter}:${selectedVerse.verse} (${bibleVersion})\n\n"${typedText || selectedVerse.text}"`;
    navigator.clipboard.writeText(textToCopy);
    toast({ title: "Copied!", description: "Verse copied to clipboard" });
  };

  const handleShare = () => {
    const textToShare = `${selectedVerse.book} ${selectedVerse.chapter}:${selectedVerse.verse} (${bibleVersion})\n\n"${typedText || selectedVerse.text}"\n\n- Shared via Gospel Across The Nations`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(textToShare)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Live Bible Typing</h1>
        <p className="text-muted-foreground">Type and share scripture with the world</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Typing Area */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className={displayMode === "fullscreen" ? "fixed inset-4 z-50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Type Your Verse
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDisplayMode(displayMode === "fullscreen" ? "normal" : "fullscreen")}
              >
                {displayMode === "fullscreen" ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <select 
                  value={bibleVersion}
                  onChange={(e) => setBibleVersion(e.target.value)}
                  className="flex-1 min-w-[120px] h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
                >
                  <option value="NKJV">NKJV</option>
                  <option value="NLT">NLT</option>
                  <option value="NSV">NSV</option>
                </select>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="flex-1 min-w-[120px] h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm"
                >
                  <option value="English">English</option>
                  <option value="Kiswahili">Kiswahili</option>
                </select>
              </div>

              <Input
                placeholder="Start typing a verse..."
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                className="text-lg h-14"
              />

              <div className="bg-muted/50 rounded-xl p-6 min-h-[200px]">
                <p className="text-sm text-muted-foreground mb-3">
                  {selectedVerse.book} {selectedVerse.chapter}:{selectedVerse.verse} ({bibleVersion})
                </p>
                <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed">
                  {typedText || selectedVerse.text}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button onClick={handleShare} className="flex-1 min-w-[140px]">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share to WhatsApp
                </Button>
                <Button variant="outline" onClick={handleCopy} className="flex-1 min-w-[100px]">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Verse Search & Selection */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                Search Verses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Search by book or text..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {filteredVerses.map((verse, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedVerse(verse);
                      setTypedText("");
                    }}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedVerse === verse
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/50 hover:bg-muted text-foreground"
                    }`}
                  >
                    <p className="font-medium text-sm">
                      {verse.book} {verse.chapter}:{verse.verse}
                    </p>
                    <p className="text-xs mt-1 line-clamp-2 opacity-80">
                      {verse.text}
                    </p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default BibleTyping;
