import React from "react";
import { Box, Container, Typography } from "@mui/material";
import ShoppingOnlineImage from "../../assets/images/bgshopping.png";
const ShopingonlineSection = () => {
  return (
    <Box
      sx={{
        background:
          "linear-gradient(180deg, #030014 0%, #1a0a2e 50%, #030014 100%)",
        position: "relative",
        overflow: "hidden",
        py: { xs: 8, md: 12 },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(186, 156, 255, 0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1,p:0 }}>
        <Box
          sx={{
            display: "flex",
            width: "100%",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            backgroundImage: `url(${ShoppingOnlineImage})`,
            backgroundSize: {xs:"cover",sm:"contain"},
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            borderRadius: "16px",
            padding: "16px",
            boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "36px", sm: "42px", md: "56px" },
              fontWeight: 400,
              color: "#FFFFFF",
              lineHeight: { xs: "36px", sm: "56px", md: "72px" },
              mb: { xs: 2, md: 3 },
              mt: { xs: 5, md: 2 },
            }}
          >
            Shopping online still feels like guessing.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "16px", sm: "18px", md: "20px" },
              fontWeight: 400,
              color: "#EFEDFDB2",
              lineHeight: { xs: "24px", sm: "28px", md: "32px" },
              mb: { xs: 3, md: 5 },
            }}
          >
            Finding the right fit shouldn't be this hard — but it always ends up
            being a gamble.
          </Typography>

          <Box
            sx={{
              background: "rgba(30, 20, 60, 0.6)",
              backdropFilter: "blur(10px)",
              borderRadius: { xs: "16px", md: "24px" },
              padding: { xs: 4, md: 6 },
              maxWidth: { xs: "100%", md: "800px" },
              border: "1px solid rgba(186, 156, 255, 0.2)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: { xs: "24px", sm: "28px" },
                mb: 3,
                fontStyle: "italic",
              }}
            >
              We switch between size charts, compare review photos, zoom in,
              zoom out... and still hope the item looks the same on us as it
              does on screen.
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: { xs: "24px", sm: "28px" },
                mb: 3,
                fontStyle: "italic",
              }}
            >
              Meanwhile, brands struggle to show how their products truly fit
              real people.
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: { xs: "24px", sm: "28px" },
                mb: 4,
                fontStyle: "italic",
              }}
            >
              Returns increase, confidence drops, and the whole experience feels
              disconnected — like shopping blindfolded.
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 700,
                background:
                  "linear-gradient(90deg, #714DFF 0%, #9C83FF 35%, #E151FF 70%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: { xs: "24px", sm: "28px" },
                fontStyle: "italic",
              }}
            >
              "In a world where everything else is smart and personalized,
              online fashion still feels uncertain."
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ShopingonlineSection;
