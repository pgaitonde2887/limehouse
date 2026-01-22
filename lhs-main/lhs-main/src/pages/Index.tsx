import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import DiscoverSection from "@/components/DiscoverSection";
import AcademicsSection from "@/components/AcademicsSection";
import SummerProgramSection from "@/components/SummerProgramSection";
import MissionSection from "@/components/MissionSection";
import JoinSection from "@/components/JoinSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Lime House School | Traditional British Boarding School Since 1899</title>
        <meta name="description" content="Lime House School is a traditional British boarding school in Cumbria offering excellence from Primary to Sixth Form. Top 20 academic results in a warm, inclusive community." />
        <meta name="keywords" content="Lime House School, British boarding school, Cumbria, Lake District, Primary school, Senior school, Sixth Form, boarding education" />
      </Helmet>
      
      <main className="min-h-screen">
        <Header />
        <SideActions />
        <Hero />
        <Introduction />
        <DiscoverSection />
        <AcademicsSection />
        <SummerProgramSection />
        <MissionSection />
        <JoinSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
