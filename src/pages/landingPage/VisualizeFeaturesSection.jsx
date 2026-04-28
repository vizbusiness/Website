import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import ARTryOnHero from "/src/assets/images/ARPowered.png";
import SmartSizing from "/src/assets/images/SmartSizing.png";
import InsightDrivenDesign from "/src/assets/images/InsightDriven.png";

const features = [
  {
    number: "01",
    title: "AR-Powered Try-Ons",
    description: "See how outfits look, move, and fit on real bodies — instantly and accurately.",
    image: ARTryOnHero,
  },
  {
    number: "02",
    title: "Smart Sizing",
    description: "Intelligent size and fit recommendations tailored to your shape, style, and preferences.",
    image: SmartSizing,
  },
  {
    number: "03",
    title: "Insight-Driven Design",
    description: "Every interaction turns into data that helps brands create better fits, better products, and better experiences.",
    image: InsightDrivenDesign,
  },
];

const VisualizeFeaturesSection = React.memo(() => {

  return (
    <>
    <Box
      sx={{
        background: "linear-gradient(180deg, #030014 0%, #1a0a2e 50%, #030014 100%)",
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "32px", sm: "42px", md: "56px" },
            lineHeight: { xs: "40px", sm: "50px", md: "68px" },
            fontWeight: 400,
            textAlign: "center",
            mb: 3,
            px: { xs: 2, md: 0 },
          }}
        >
          Visualize bridges the gap between digital and reality.
        </Typography>

        <Typography
          sx={{
            color: "#EFEDFDB2",
            fontSize: { xs: "16px", sm: "18px", md: "20px" },
            lineHeight: { xs: "24px", sm: "28px", md: "32px" },
            fontWeight: 400,
            textAlign: "center",
            mb: { xs: 6, md: 10 },
            opacity: 0.9,
            maxWidth: "900px",
            mx: "auto",
            px: { xs: 2, md: 0 },
          }}
        >
          We're creating a smarter, more intuitive way to shop and sell fashion—combining
          technology, true-to-life fit, and personal individuality into one seamless experience.
        </Typography>

        {/* Features Grid */}
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: "stretch" }}>
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 3, md: 4 },
                alignItems: { xs: "flex-start", md: "flex-start" },
                textAlign: { xs: "start", md: "left" },
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: { xs: "20px", md: "24px" },
                p: { xs: 3, md: 4 },
                background: "rgba(255, 255, 255, 0.02)",
                boxShadow: "0 0 20px rgba(181, 102, 255, 0.1), inset 0 0 20px rgba(181, 102, 255, 0.05)",
                height: "100%",
              }}
            >
              <Box
                sx={{
                  flex: { xs: "1", md: "1" },
                  display: "flex",
                  flexDirection: "column",
                  width: { xs: "100%", md: "50%" },
                  maxWidth: { xs: "100%", md: "600px" },
                  order: { xs: 1, md: 1 },
                }}
              >
                <Typography
                  sx={{
                    color: "rgba(255, 255, 255, 0.4)",
                    fontSize: { xs: "56px", sm: "72px", md: "96px" },
                    lineHeight: { xs: "64px", sm: "80px", md: "104px" },
                    fontWeight: 300,
                    mb: 1,
                  }}
                >
                  {features[0].number}
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontSize: { xs: "24px", sm: "28px", md: "32px" },
                    lineHeight: { xs: "32px", sm: "36px", md: "40px" },
                    fontWeight: 400,
                    mb: 2,
                  }}
                >
                  {features[0].title}
                </Typography>
                <Typography
                  sx={{
                    color: "#EFEDFDB2",
                    fontSize: { xs: "14px", sm: "16px", md: "18px" },
                    lineHeight: { xs: "22px", sm: "24px", md: "28px" },
                    fontWeight: 400,
                    opacity: 0.85,
                  }}
                >
                  {features[0].description}
                </Typography>
              </Box>
              <Box
                sx={{
                  flex: { xs: "1", md: "1" },
                  width: { xs: "100%", md: "50%" },
                  maxWidth: { xs: "100%", md: "500px" },
                  borderRadius: { xs: "16px", md: "24px" },
                  overflow: "hidden",
                  order: { xs: 2, md: 2 },
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                  height: { xs: "auto", md: "100%" },
                  minHeight: { xs: "250px",sm:"0px", md: "300px" },
                }}
              >
                <img
                  src={features[0].image}
                  alt={features[0].title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                alignItems: { xs: "flex-start", md: "flex-start" },
                textAlign: { xs: "start", md: "left" },
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: { xs: "20px", md: "24px" },
                p: { xs: 3, md: 4 },
                background: "rgba(255, 255, 255, 0.02)",
                boxShadow: "0 0 20px rgba(181, 102, 255, 0.1), inset 0 0 20px rgba(181, 102, 255, 0.05)",
                height: "100%",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  order: { xs: 1, md: 1 },
                }}
              >
                <Typography
                  sx={{
                    color: "rgba(255, 255, 255, 0.4)",
                    fontSize: { xs: "56px", sm: "72px", md: "96px" },
                    lineHeight: { xs: "64px", sm: "80px", md: "104px" },
                    fontWeight: 300,
                    mb: 1,
                  }}
                >
                  {features[1].number}
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontSize: { xs: "24px", sm: "28px", md: "32px" },
                    lineHeight: { xs: "32px", sm: "36px", md: "40px" },
                    fontWeight: 400,
                    mb: 2,
                  }}
                >
                  {features[1].title}
                </Typography>
                <Typography
                  sx={{
                    color: "#EFEDFDB2",
                    fontSize: { xs: "14px", sm: "16px", md: "18px" },
                    lineHeight: { xs: "22px", sm: "24px", md: "28px" },
                    fontWeight: 400,
                    opacity: 0.85,
                  }}
                >
                  {features[1].description}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "100%",
                  borderRadius: { xs: "16px", md: "24px" },
                  overflow: "hidden",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                  height: { xs: "250px", md: "300px" },
                  flexShrink: 0,
                  order: { xs: 2, md: 2 },
                }}
              >
                <img
                  src={features[1].image}
                  alt={features[1].title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                alignItems: { xs: "flex-start", md: "flex-start" },
                textAlign: { xs: "start", md: "left" },
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: { xs: "20px", md: "24px" },
                p: { xs: 3, md: 4 },
                background: "rgba(255, 255, 255, 0.02)",
                boxShadow: "0 0 20px rgba(181, 102, 255, 0.1), inset 0 0 20px rgba(181, 102, 255, 0.05)",
                height: "100%",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  order: { xs: 1, md: 1 },
                }}
              >
                <Typography
                  sx={{
                    color: "rgba(255, 255, 255, 0.4)",
                    fontSize: { xs: "56px", sm: "72px", md: "96px" },
                    lineHeight: { xs: "64px", sm: "80px", md: "104px" },
                    fontWeight: 300,
                    mb: 1,
                  }}
                >
                  {features[2].number}
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontSize: { xs: "24px", sm: "28px", md: "32px" },
                    lineHeight: { xs: "32px", sm: "36px", md: "40px" },
                    fontWeight: 400,
                    mb: 2,
                  }}
                >
                  {features[2].title}
                </Typography>
                <Typography
                  sx={{
                    color: "#EFEDFDB2",
                    fontSize: { xs: "14px", sm: "16px", md: "18px" },
                    lineHeight: { xs: "22px", sm: "24px", md: "28px" },
                    fontWeight: 400,
                    opacity: 0.85,
                  }}
                >
                  {features[2].description}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "100%",
                  borderRadius: { xs: "16px", md: "24px" },
                  overflow: "hidden",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                  height: { xs: "250px", md: "300px" },
                  flexShrink: 0,
                  order: { xs: 2, md: 2 },
                }}
              >
                <img
                  src={features[2].image}
                  alt={features[2].title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
    </>
  );
});

export default VisualizeFeaturesSection;

