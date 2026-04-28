import { Box, Container, Typography, Skeleton } from "@mui/material";
import React from "react";
import DOMPurify from "dompurify";
import SeoHead from "../../components/SeoHead";
import Navbar from "../landingPage/Navbar";
import Footer from "../landingPage/Footer";
import BgImage from "../../assets/images/privacybg.png";
import { useTermsAndConditions } from "../../api/hooks/useLegalQueries";

const TermsAndConditionsPage = () => {
  const { data, isLoading } = useTermsAndConditions();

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

    // Fallback to static content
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
          Welcome to Visualize! These Terms and Conditions outline the rules
          and regulations for the use of Visualize's website, platform, and
          services. By accessing or using our platform, you agree to comply
          with and be bound by the following terms. If you do not agree to
          these terms, you must not use the platform.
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
          1. Acceptance of Terms
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 2,
          }}
        >
          By accessing or using Visualize's services, you agree to comply with
          all of the terms, conditions, and guidelines set out in this
          agreement. If you do not agree to these terms, you may not use the
          platform.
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
          2. User Eligibility
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 2,
          }}
        >
          You must be 18 years of age or older to create an account and use
          the platform. By registering, you agree that the information you
          provide is accurate and that you have the legal right to use the
          platform for employment-related purposes.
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
          3. Account Registration
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 2,
          }}
        >
          When you create an account, you must provide accurate and complete
          information. You are responsible for maintaining the confidentiality
          of your account and password. Visualize reserves the right to
          suspend or terminate accounts found to be in violation of these
          Terms.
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
          4. Use of the Platform
        </Typography>

        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 2,
            ml: 2,
          }}
        >
          (a) For Candidates- You may create a profile, upload a CV, and
          provide other details relevant to potential employers. You may use
          the platform to be discovered by employers for suitable job
          opportunities.
        </Typography>

        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 2,
          }}
        >
          (b) For Employers- You may use the platform to search for
          candidates, post job openings, and communicate with potential hires.
          You agree not to use the platform for any unlawful or discriminatory
          purposes, or to harass or exploit other users.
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
          5. Data Privacy
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "28px",
            color: "#EFEDFDB2",
            mb: 3,
            ml: 2,
          }}
        >
          Your privacy is important to us. By using the platform, you agree to
          our Privacy Policy, which explains how we collect, use, and protect
          your personal data.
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
          By creating an account and using Visualize, you acknowledge that you
          have read, understood, and agree to be bound by these Terms and
          Conditions.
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
        title="Terms and Conditions"
        description="Terms and conditions for using Visualize Fashion's AR platform and services."
        path="/terms-and-conditions"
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
          Terms & Conditions
        </Typography>

        {renderContent()}
      </Container>

      <Footer />
    </Box>
  );
};

export default TermsAndConditionsPage;

