import { Box, Container, Divider, styled, Typography } from "@mui/material";
import React from "react";
import SeoHead from "../../components/SeoHead";
import Navbar from "../landingPage/Navbar";
import Footer from "../landingPage/Footer";

const SectionTitle = styled(Typography)(() => ({
  fontSize: "20px",
  fontWeight: 700,
  marginTop: "20px",
  marginBottom: "8px",
  color: "#000000",
}));

const SectionText = styled(Typography)(() => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "24px",
  marginBottom: "12px",
  color: "#666666",
}));

const BulletText = styled(Box)(({ theme }) => ({
  fontSize: "16px",
  lineHeight: "24px",
  marginBottom: "10px",
  color: "#666666",
  marginLeft: "25px",
  position: "relative",
  "&::before": {
    content: '"•"',
    marginRight: "8px",
    fontWeight: "bold",
    color: "#000000",
    position: "absolute",
    left: "-17px",
    top: "0",
  },
  [theme.breakpoints.down("sm")]: {
    "& span": {
      display: "block",
      marginBottom: "4px",
      marginRight: 0,
    },
  },
}));

const Bold = ({ children }) => (
  <Typography
    component="span"
    sx={{
      fontWeight: 600,
      display: "inline",
      mx: "6px",
    }}
  >
    {children}
  </Typography>
);

const ReturnPolicyPage = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F0EEE9",
      }}
    >
      <SeoHead
        title="Return Policy"
        description="Return and refund policy for Visualize Fashion."
        path="/return-policy"
      />
      <Navbar />

      <Container
        maxWidth="xl"
        sx={{
          flexGrow: 1,
          py: 3,
          display: "flex",
          flexDirection: "column",
          mt: 20,
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            sx={{ fontSize: "30px", fontWeight: 700, color: "#000000" }}
          >
            Return Policy
          </Typography>

          <SectionTitle>Investment/Service Nature</SectionTitle>
          <SectionText>
            All investments are <Bold>asset-backed</Bold> (livestock/farm
            projects) and returns are linked to the performance of the
            underlying assets.
          </SectionText>

          <SectionTitle>Return Timeline</SectionTitle>
          <BulletText>
            Returns typically begin within <Bold>6 to 12 months</Bold>,
            depending on the project cycle.
          </BulletText>
          <BulletText>
            ROI ranges between <Bold>12–30% annually</Bold>, as indicated in
            each project listing.
          </BulletText>
          <BulletText>
            Payouts may be <Bold>periodic (quarterly/semi-annual)</Bold> or{" "}
            <Bold>lump-sum at maturity.</Bold>
          </BulletText>

          <SectionTitle>Early Withdrawal</SectionTitle>
          <BulletText>
            Direct withdrawal during the project cycle is not guaranteed.
          </BulletText>
          <BulletText>
            However, investors may choose to{" "}
            <Bold>
              sell their tokens/stakes via our secondary marketplace, subject to
              buyer availability
            </Bold>
            .
          </BulletText>

          <SectionTitle>Guarantees & Risks</SectionTitle>
          <BulletText>
            While we insure livestock and conduct strict farm vetting,
            investments are subject to <Bold>market and operational risk</Bold>.
          </BulletText>
          <BulletText>
            ROI projections are <Bold>estimates, not guarantees</Bold>.
          </BulletText>
          <BulletText>
            In the rare event of unforeseen losses, insurance and
            risk-mitigation measures will minimize impact, but{" "}
            <Bold>capital is subject to risk</Bold> as with any investment.
          </BulletText>

          <SectionTitle>Refund Policy</SectionTitle>
          <BulletText>
            Refunds are available <Bold>only before project allocation</Bold>.
            Once funds are deployed into farm/livestock assets, cancellation is
            not possible.
          </BulletText>
          <BulletText>
            If a project fails to initiate, investors will receive a{" "}
            <Bold>100% refund</Bold> of their invested amount.
          </BulletText>
        </Box>

        <Divider sx={{ border: "1px solid #C2C2C2", mt: 2 }} />
      </Container>

      {/* Footer always at bottom */}
      <Footer />
    </Box>
  );
};

export default ReturnPolicyPage;
