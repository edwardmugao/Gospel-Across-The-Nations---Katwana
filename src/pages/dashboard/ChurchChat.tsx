import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessageSquare, Send, Search, Phone, Video, MoreVertical, Image, Smile } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

interface ChatContact {
  id: string;
  name: string;
  churchName: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  avatar: string;
}

interface Message {
  id: string;
  text: string;
  sender: "me" | "them";
  time: string;
}

const mockContacts: ChatContact[] = [
  { id: "1", name: "Pastor John", churchName: "Grace Chapel", lastMessage: "God bless you!", time: "10:30 AM", unread: 2, online: true, avatar: "J" },
  { id: "2", name: "Sister Mary", churchName: "Faith Assembly", lastMessage: "See you at the service", time: "9:15 AM", unread: 0, online: true, avatar: "M" },
  { id: "3", name: "Deacon Peter", churchName: "Living Waters", lastMessage: "The meeting is confirmed", time: "Yesterday", unread: 0, online: false, avatar: "P" },
  { id: "4", name: "Brother James", churchName: "New Life Church", lastMessage: "Amen!", time: "Yesterday", unread: 5, online: false, avatar: "J" },
  { id: "5", name: "Youth Fellowship", churchName: "Group Chat", lastMessage: "Welcome new members!", time: "Monday", unread: 12, online: true, avatar: "Y" },
];

const mockMessages: Message[] = [
  { id: "1", text: "Good morning! How are you?", sender: "them", time: "10:00 AM" },
  { id: "2", text: "I'm blessed, thank you! How about you?", sender: "me", time: "10:05 AM" },
  { id: "3", text: "All glory to God! I wanted to discuss the upcoming youth conference.", sender: "them", time: "10:10 AM" },
  { id: "4", text: "Yes, we need to finalize the schedule for next Sunday.", sender: "me", time: "10:15 AM" },
  { id: "5", text: "I'll send you the details. Also, can you lead the opening prayer?", sender: "them", time: "10:20 AM" },
  { id: "6", text: "Of course! I'd be honored to.", sender: "me", time: "10:25 AM" },
  { id: "7", text: "God bless you!", sender: "them", time: "10:30 AM" },
];

const ChurchChat = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContact, setSelectedContact] = useState<ChatContact | null>(mockContacts[0]);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const filteredContacts = mockContacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.churchName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([...messages, newMsg]);
    setNewMessage("");
  };

  return (
    <div className="h-[calc(100vh-8rem)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4"
      >
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Church Chat</h1>
        <p className="text-muted-foreground">Connect with fellow believers across East Africa</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4 h-[calc(100%-5rem)]">
        {/* Contacts List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search contacts..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-2 pt-0">
              {filteredContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left ${
                    selectedContact?.id === contact.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                      selectedContact?.id === contact.id ? "bg-primary-foreground/20" : "bg-primary/10 text-primary"
                    }`}>
                      {contact.avatar}
                    </div>
                    {contact.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p className="font-medium truncate">{contact.name}</p>
                      <span className={`text-xs ${selectedContact?.id === contact.id ? "opacity-80" : "text-muted-foreground"}`}>
                        {contact.time}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className={`text-sm truncate ${selectedContact?.id === contact.id ? "opacity-80" : "text-muted-foreground"}`}>
                        {contact.lastMessage}
                      </p>
                      {contact.unread > 0 && (
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          selectedContact?.id === contact.id ? "bg-primary-foreground/20" : "bg-primary text-primary-foreground"
                        }`}>
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Chat Window */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="h-full flex flex-col">
            {selectedContact ? (
              <>
                {/* Chat Header */}
                <CardHeader className="border-b border-border pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                          {selectedContact.avatar}
                        </div>
                        {selectedContact.online && (
                          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-background rounded-full" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{selectedContact.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {selectedContact.online ? "Online" : "Offline"} • {selectedContact.churchName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="w-5 h-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="w-5 h-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] p-3 rounded-2xl ${
                          message.sender === "me"
                            ? "bg-primary text-primary-foreground rounded-br-md"
                            : "bg-muted text-foreground rounded-bl-md"
                        }`}
                      >
                        <p>{message.text}</p>
                        <p className={`text-xs mt-1 ${message.sender === "me" ? "opacity-70" : "text-muted-foreground"}`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>

                {/* Message Input */}
                <div className="p-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Smile className="w-5 h-5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Image className="w-5 h-5 text-muted-foreground" />
                    </Button>
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="icon">
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Select a contact to start chatting</p>
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ChurchChat;
