import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ExercisePage from "./pages/ExercisePage";
import MusicPage from "./pages/MusicPage";
import ChatPage from "./pages/ChatPage";
import MoviesPage from "./pages/MoviesPage";
import AboutPage from "./pages/AboutPage";
import SupportPage from "./pages/SupportPage";
import LearnMorePage from "./pages/LearnMorePage";
import AuthPage from "./pages/AuthPage";
import AssignmentTestPage from "./pages/AssignmentTestPage";
import OnboardingPage from "./pages/OnboardingPage";
import DashboardPage from "./pages/DashboardPage";

import SchedulePage from "./pages/SchedulePage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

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
          <Route path="/exercise" element={<ExercisePage />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/learn-more" element={<LearnMorePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/assignment-test" element={<AssignmentTestPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </AuthProvider>
  </QueryClientProvider>
);

export default App;
