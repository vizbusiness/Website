import React from "react";
import { Box } from "@mui/material";
import SeoHead from "../../components/SeoHead";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TryOnSection from "./TryOnSection";
import GetTheAppSection from "./GetTheAppSection";
import JoinBetaSection from "./JoinBetaSection";
import ContactSection from "./ContactSection";
import WhyShopSection from "./WhyShopSection";
import HeroSection from "./HeroSection";
import VisualizeFeaturesSection from "./VisualizeFeaturesSection";
import ShopingonlineSection from "./ShopingonlineSection";

const LandingPage = () => {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#030014" }}>
      <SeoHead
        title="Visualize – AR Fashion & Virtual Try-On"
        description="Experience the future of shopping with Visualize's AR platform. Virtual try-on technology, AI-powered fashion solutions, and a seamless 3D shopping experience."
        path="/"
      />
      <Navbar />
      <HeroSection />
      <ShopingonlineSection />
      <VisualizeFeaturesSection />
      <WhyShopSection />
      {/* <TryOnSection /> */}
      <GetTheAppSection />
      <JoinBetaSection />
      <ContactSection />
      <Footer />
    </Box>
  );
};

export default LandingPage;
