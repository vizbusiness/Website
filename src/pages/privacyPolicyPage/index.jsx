import { Box, Container, Typography, Skeleton } from "@mui/material";
import React from "react";
import DOMPurify from "dompurify";
import SeoHead from "../../components/SeoHead";
import Navbar from "../landingPage/Navbar";
import Footer from "../landingPage/Footer";
import BgImage from "../../assets/images/privacybg.png";
import { usePrivacyPolicy } from "../../api/hooks/useLegalQueries";

const PrivacyPolicyPage = () => {
  const { data, isLoading } = usePrivacyPolicy();

  // The content from API is expected to be in data.data.legalContent.content
  const dynamicContent = data?.data?.legalContent?.content;

  const renderContent = () => {
    if (isLoading) {
      return (
        <Box sx={{ py: 2 }}>
          <Skeleton variant="text" sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', mb: 2 }} height={40} width="60%" />
          <Skeleton variant="rectangular" sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)', mb: 2 }} height={200} />
          <Skeleton variant="text" sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', mb: 2 }} height={30} width="80%" />
          <Skeleton variant="rectangular" sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)', mb: 2 }} height={150} />
        </Box>
      );
    }

    if (dynamicContent) {
      return (
        <Box>
          <Box
            sx={{
              color: "#EFEDFDB2",
              "& h1, & h2, & h3, & h4, & h5, & h6": { color: "#FFFFFF", mt: 3, mb: 1.5, fontWeight: 600 },
              "& p": { mb: 2, fontSize: "18px", lineHeight: "28px" },
              "& ul": { mb: 2, ml: 4 },
              "& li": { mb: 1, fontSize: "18px", lineHeight: "28px" },
            }}
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(dynamicContent) }}
          />
        </Box>
      );
    }

    // Fallback to static content if API fails or returns no content
    return (
      <Box>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
          }}
        >
          At Visualize, we are committed to protecting your privacy and ensuring
          that your personal information is secure. This Privacy Policy explains
          how we collect, use, and share your information when you use our app
          and services. By using Visualize, you agree to the practices outlined
          in this policy.
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#FFFFFF",
            mb: 1,
          }}
        >
          Information We Collect: We collect the following types of information-
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#FFFFFF",
            mb: 1,
            ml: 2,
          }}
        >
          1.1 Personal Information
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 2,
            ml: 4,
          }}
        >
          • When you register for an account, we collect personal details such
          as your name, email address, phone number, and any additional profile
          information you provide (e.g., work experience, education, skills,
          etc.).
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 4,
          }}
        >
          • If you apply for jobs through the app, we collect information such
          as your resume, cover letter, and other application materials.
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#FFFFFF",
            mb: 1,
            ml: 2,
          }}
        >
          1.2 Usage Information
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 4,
          }}
        >
          • We collect information about your interactions with the app,
          including pages viewed, searches performed, jobs applied to, and other
          activity within the platform.
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#FFFFFF",
            mb: 1,
            ml: 2,
          }}
        >
          1.3 Device Information
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 4,
          }}
        >
          • We may collect information about the device you use to access our
          app, such as your device's IP address, operating system, browser type,
          and location (if enabled).
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#FFFFFF",
            mb: 1,
            ml: 2,
          }}
        >
          1.4 Cookies and Tracking
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 4,
          }}
        >
          • We use cookies and similar technologies to enhance your experience
          on the app. Cookies help us understand how users interact with the
          platform, customize your experience, and improve our services.
        </Typography>

        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
          }}
        >
          We may update this Privacy Policy from time to time to reflect changes
          in our practices or legal requirements. When we update the policy, we
          will notify you by revising the "Effective Date" above and, in some
          cases, provide additional notice (such as via email or in-app
          notification).
        </Typography>
      </Box>
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#030014",
        backgroundImage: `url(${BgImage})`,
        backgroundPosition: "top center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <SeoHead
        title="Privacy Policy"
        description="Privacy policy for Visualize Fashion. How we collect, use, and protect your data."
        path="/privacy-policy"
      />
      <Navbar />

      <Container
        maxWidth="lg"
        sx={{
          flexGrow: 1,
          py: 8,
          mt: 8,
          mb: 5,
          p: { xs: 3, sm: 5 },
        }}
      >
        <Typography
          align="center"
          gutterBottom
          sx={{
            fontWeight: 400,
            color: "#FFFFFF",
            fontSize: { xs: "44px", sm: "56px" },
            lineHeight: { xs: "60px", sm: "64px" },
            mb: 4,
            textAlign: { xs: "left", md: "center" },
          }}
        >
          Privacy Policy
        </Typography>

        {renderContent()}
      </Container>

      <Footer />
    </Box>
  );
};

export default PrivacyPolicyPage;

