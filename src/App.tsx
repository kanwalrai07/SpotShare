import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NotificationProvider } from "@/components/Notifications/NotificationProvider";
import Index from "./pages/Index";
import SearchPage from "./pages/SearchPage";
import SpotDetail from "./pages/SpotDetail";
import BookingFlow from "./pages/BookingFlow";
import Dashboard from "./pages/Dashboard";
import ListSpot from "./pages/ListSpot";
import AuthPage from "./pages/AuthPage";
import ShareSpot from "./pages/ShareSpot";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <NotificationProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/spot/:id" element={<SpotDetail />} />
            <Route path="/booking/:id" element={<BookingFlow />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/list-spot" element={<ListSpot />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/share-spot" element={<ShareSpot />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
