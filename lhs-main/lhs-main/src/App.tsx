import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import HistoryPage from "./pages/HistoryPage";
import HeadTeacherPage from "./pages/HeadTeacherPage";
import DocPage from "./pages/DocPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/history" element={<HistoryPage />} />
            <Route path="/about/headteacher" element={<HeadTeacherPage />} />
            <Route path="/about/mission-vision" element={<DocPage pageKey="mission-vision" />} />
            <Route path="/about/policies" element={<DocPage pageKey="policies" />} />
            <Route path="/about/inspection" element={<DocPage pageKey="inspection" />} />

            <Route path="/academics" element={<DocPage pageKey="academics" />} />
            <Route path="/academics/primary" element={<DocPage pageKey="primary-school" />} />
            <Route path="/academics/senior" element={<DocPage pageKey="senior-school" />} />
            <Route path="/academics/sixth-form" element={<DocPage pageKey="sixth-form" />} />
            <Route path="/academics/results" element={<DocPage pageKey="academic-results" />} />
            <Route path="/academics/university-destinations" element={<DocPage pageKey="university-destinations" />} />
            <Route path="/academics/sen" element={<DocPage pageKey="sen" />} />

            <Route path="/boarding" element={<DocPage pageKey="boarding" />} />
            <Route path="/boarding/options" element={<DocPage pageKey="boarding-option" />} />
            <Route path="/boarding/life" element={<DocPage pageKey="boarding-life" />} />
            <Route path="/boarding/pastoral-care" element={<DocPage pageKey="pastoral-care" />} />
            <Route path="/boarding/meals" element={<DocPage pageKey="meals" />} />

            <Route path="/admissions" element={<DocPage pageKey="admissions" />} />
            <Route path="/admissions/uk" element={<DocPage pageKey="uk-admissions" />} />
            <Route path="/admissions/international" element={<DocPage pageKey="international-admissions" />} />
            <Route path="/admissions/scholarships-fees" element={<DocPage pageKey="scholarships-fees" />} />
            <Route path="/admissions/term-dates" element={<DocPage pageKey="term-dates" />} />

            <Route path="/life-at-lime-house" element={<DocPage pageKey="life-at-lime-house" />} />
            <Route path="/life-at-lime-house/stories" element={<DocPage pageKey="school-stories" />} />
            <Route path="/life-at-lime-house/sport" element={<DocPage pageKey="sports" />} />
            <Route path="/life-at-lime-house/extracurricular" element={<DocPage pageKey="extracurricular-activity" />} />
            <Route path="/life-at-lime-house/music-arts" element={<DocPage pageKey="music-creative-arts" />} />
            <Route path="/life-at-lime-house/duke-of-edinburgh" element={<DocPage pageKey="duke-of-edinbergh" />} />
            <Route path="/life-at-lime-house/student-wellbeing" element={<DocPage pageKey="student-wellbeing" />} />

            <Route path="/summer-school" element={<DocPage pageKey="international-summer-school" />} />
            <Route path="/news-events" element={<DocPage pageKey="news-events" />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
