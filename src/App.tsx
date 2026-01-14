import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import BibleTyping from "./pages/dashboard/BibleTyping";
import ChurchChat from "./pages/dashboard/ChurchChat";
import Events from "./pages/dashboard/Events";
import Directory from "./pages/dashboard/Directory";
import ZoomMeetings from "./pages/dashboard/ZoomMeetings";
import ChurchMap from "./pages/dashboard/ChurchMap";
import Announcements from "./pages/dashboard/Announcements";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="bible" element={<BibleTyping />} />
              <Route path="chat" element={<ChurchChat />} />
              <Route path="events" element={<Events />} />
              <Route path="directory" element={<Directory />} />
              <Route path="zoom" element={<ZoomMeetings />} />
              <Route path="map" element={<ChurchMap />} />
              <Route path="announcements" element={<Announcements />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
