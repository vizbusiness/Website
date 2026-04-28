import React from "react";
import { Box, Container, Typography, Grid, Button } from "@mui/material";
import ShopWithUsBg from "../../assets/images/shopWithUsBg.png";
import ARTryOnIcon from "../../components/icons/ARTryOnIcon";
import MarketPlaceIcon from "../../components/icons/MarketPlaceIcon";
import ShipmentIcon from "../../components/icons/ShipmentIcon";
import EasyReturnsIcon from "../../components/icons/EasyReturnsIcon";

const features = [
  {
    icon: ARTryOnIcon,
    title: "Perfect Fit Guarantee",
    description:
      "Advanced AR technology ensures you see exactly how each item will look on you before you buy.",
  },
  {
    icon: MarketPlaceIcon,
    title: "Endless Selection",
    description:
      "Explore thousands of brands and styles from top retailers, all in one seamless place.",
  },
  {
    icon: ShipmentIcon,
    title: "Personalized Experience",
    description:
      "Get smart recommendations tailored to your measurements, fit profile, and style preferences.",
  },
  {
    icon: EasyReturnsIcon,
    title: "Confidence in Every Purchase",
    description:
      "Reduce returns and buyer’s remorse with accurate size prediction and visual previews.",
  },
];

const WhyShopSection = React.memo(() => {

  return (
    <>
      <Container
        maxWidth="lg"
        id="features"
        sx={{
          py: 12,
          backgroundImage: { xs: "none", sm: `url(${ShopWithUsBg})`},
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <Button
            sx={{
              fontSize: "12px",
              fontWeight: 500,
              borderRadius: "50px",
              color: "#FFFFFF",
              px: 5,
              py: 0.5,
              textTransform: "none",
              background:
                "linear-gradient(90deg, rgba(229, 156, 255, 0.24) 0.01%, rgba(186, 156, 255, 0.24) 50.01%, rgba(156, 178, 255, 0.24) 100%)",
            }}
          >
            Our Features
          </Button>
          <Typography
            sx={{
              fontSize: { xs: "36px", sm: "56px" },
              lineHeight: { xs: "43.2px", sm: "64px" },
              fontWeight: 400,
              color: "#FFFFFF",
              mt: 3,
              textAlign: "center",
            }}
            gutterBottom
          >
            Why Shop With Visualize
          </Typography>
          <Typography
            sx={{
              fontSize: { sm: "18px" },
              lineHeight: { xs: "24px", sm: "28px" },
              fontWeight: 400,
              color: "#EFEDFDB2",
              textAlign: "center",
            }}
          >
            Experience a New ear of online fashion shopping with technology that
            puts you first.
          </Typography>
        </Box>
        <Grid container spacing={4} sx={{ mt: { xs: 6, md: 18 }, px: { md: 5 } }}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 6 }} key={index}>
              <Box
                id={
                  feature.title === "Easy Returns & Refunds"
                    ? "easy-returns-and-refunds"
                    : undefined
                }
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "center", sm: "center", md: "center" },
                  textAlign: { xs: "center", sm: "center", md: "center" },
                  px: 2,
                  border: { xs: "1px solid rgba(186, 156, 255, 0.2)", sm: "none" },
                  borderRadius: { xs: "16px", sm: 0 },
                  py: { xs: 3, sm: 0 },
                  background: { xs: "rgba(30, 20, 60, 0.3)", sm: "transparent" },
                }}
              >
                <Box sx={{ mb: 2 }}>
                  <feature.icon />
                </Box>
                <Typography
                  sx={{
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: 700,
                    color: "#F4F0FF",
                    mb: 1,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: 400,
                    color: "#EFEDFDB2",
                    width: { xs: "100%", md: "400px" },
                    mb: { md: 4 },
                  }}
                >
                  {feature.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
});

export default WhyShopSection;
