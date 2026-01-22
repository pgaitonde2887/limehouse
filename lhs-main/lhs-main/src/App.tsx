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
import MissionVisionPage from "./pages/MissionVisionPage";
import PoliciesPage from "./pages/PoliciesPage";
import InspectionPage from "./pages/InspectionPage";
import AcademicsPage from "./pages/AcademicsPage";
import PrimarySchoolPage from "./pages/PrimarySchoolPage";
import SeniorSchoolPage from "./pages/SeniorSchoolPage";
import SixthFormPage from "./pages/SixthFormPage";
import AcademicResultsPage from "./pages/AcademicResultsPage";
import UniversityDestinationsPage from "./pages/UniversityDestinationsPage";
import SENPage from "./pages/SENPage";
import BoardingPage from "./pages/BoardingPage";
import BoardingOptionsPage from "./pages/BoardingOptionsPage";
import BoardingLifePage from "./pages/BoardingLifePage";
import PastoralCarePage from "./pages/PastoralCarePage";
import MealsPage from "./pages/MealsPage";
import AdmissionsPage from "./pages/AdmissionsPage";
import UKAdmissionsPage from "./pages/UKAdmissionsPage";
import InternationalAdmissionsPage from "./pages/InternationalAdmissionsPage";
import ScholarshipsFeesPage from "./pages/ScholarshipsFeesPage";
import TermDatesPage from "./pages/TermDatesPage";
import LifeAtLimeHousePage from "./pages/LifeAtLimeHousePage";
import SchoolStoriesPage from "./pages/SchoolStoriesPage";
import SportsPage from "./pages/SportsPage";
import ExtracurricularPage from "./pages/ExtracurricularPage";
import MusicCreativeArtsPage from "./pages/MusicCreativeArtsPage";
import DukeOfEdinburghPage from "./pages/DukeOfEdinburghPage";
import StudentWellbeingPage from "./pages/StudentWellbeingPage";
import InternationalSummerSchoolPage from "./pages/InternationalSummerSchoolPage";
import NewsEventsPage from "./pages/NewsEventsPage";
import ContactPage from "./pages/ContactPage";
import DocPage from "./pages/DocPage";
import NotFound from "./pages/NotFound";
import ScrollToTop from "@/components/ScrollToTop";
import { useEffect } from "react";
import { preloadHeroImagesProgressive } from "@/utils/imagePreloader";

const queryClient = new QueryClient();

const App = () => {
  // Preload hero images when app first loads
  useEffect(() => {
    preloadHeroImagesProgressive();
  }, []);

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about/history" element={<HistoryPage />} />
              <Route path="/about/headteacher" element={<HeadTeacherPage />} />
              <Route path="/about/mission-vision" element={<MissionVisionPage />} />
              <Route path="/about/policies" element={<PoliciesPage />} />
              <Route path="/about/inspection" element={<InspectionPage />} />

              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/academics/primary" element={<PrimarySchoolPage />} />
              <Route path="/academics/senior" element={<SeniorSchoolPage />} />
              <Route path="/academics/sixth-form" element={<SixthFormPage />} />
              <Route path="/academics/results" element={<AcademicResultsPage />} />
              <Route path="/academics/university-destinations" element={<UniversityDestinationsPage />} />
              <Route path="/academics/sen" element={<SENPage />} />

              <Route path="/boarding" element={<BoardingPage />} />
              <Route path="/boarding/options" element={<BoardingOptionsPage />} />
              <Route path="/boarding/life" element={<BoardingLifePage />} />
              <Route path="/boarding/pastoral-care" element={<PastoralCarePage />} />
              <Route path="/boarding/meals" element={<MealsPage />} />

              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/admissions/uk" element={<UKAdmissionsPage />} />
              <Route path="/admissions/international" element={<InternationalAdmissionsPage />} />
              <Route path="/admissions/scholarships-fees" element={<ScholarshipsFeesPage />} />
              <Route path="/admissions/term-dates" element={<TermDatesPage />} />

              <Route path="/life-at-lime-house" element={<LifeAtLimeHousePage />} />
              <Route path="/life-at-lime-house/stories" element={<SchoolStoriesPage />} />
              <Route path="/life-at-lime-house/sport" element={<SportsPage />} />
              <Route path="/life-at-lime-house/extracurricular" element={<ExtracurricularPage />} />
              <Route path="/life-at-lime-house/music-arts" element={<MusicCreativeArtsPage />} />
              <Route path="/life-at-lime-house/duke-of-edinburgh" element={<DukeOfEdinburghPage />} />
              <Route path="/life-at-lime-house/student-wellbeing" element={<StudentWellbeingPage />} />

              <Route path="/summer-school" element={<InternationalSummerSchoolPage />} />
              <Route path="/news-events" element={<NewsEventsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
