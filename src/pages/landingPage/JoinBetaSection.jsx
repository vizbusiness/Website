import React, {  useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";
import BgImage from "../../assets/images/betabg.png";
import JoinBetaDialog from "../../components/JoinBetaDialog";

const JoinBetaSection = () => {

  // const handleWatchDemoClick = () => {
  //   const element = document.getElementById("try-on");
  //   if (element) {
  //     const navbarHeight = 100;
  //     const elementPosition = element.offsetTop - navbarHeight;
  //     window.scrollTo({ top: elementPosition, behavior: "smooth" });
  //   }
  // };

  const [joinBetaOpen, setJoinBetaOpen] = useState(false);

  return (
    <>
      <Container
        id="join-beta"
        maxWidth="lg"
        sx={{
          backgroundImage: `url(${BgImage})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderRadius: "16px",
          textAlign: "center",
          color: "#FFFFFF",
          pt: { xs: 5, md: 10 },
          pb: { xs: 25, md: 10 },
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <Box>
          <Button
            onClick={() => setJoinBetaOpen(true)}
            variant="contained"
            size="medium"
            sx={{
              background:
                "linear-gradient(90deg, #E59CFF3D 0%, #BA9CFF3D 50%, #9CB2FF3D 100%)",
              color: "#fff",
              border: "none",
              borderRadius: "50px",
              textTransform: "none",
              px: 5,
              "&:hover": {
                background:
                  "linear-gradient(90deg, #E59CFF4D 0%, #BA9CFF4D 50%, #9CB2FF4D 100%)",
              },
            }}
          >
            Join Beta
          </Button>
        </Box>

        <Box>
          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "48px", md: "88px" },
              fontWeight: 300,

              lineHeight: { xs: "62px", md: "95px" },
            }}
          >
            Be the First to
          </Typography>
          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "48px", md: "88px" },
              fontWeight: 300,

              lineHeight: { xs: "62px", md: "95px" },
            }}
          >
            Experience the
          </Typography>
          <Typography
            sx={{
              background:
                "linear-gradient(78.75deg, #714DFF 0%, #9C83FF 31.28%, #E151FF 77.97%, #FFF759 95.64%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent", // fallback
              fontSize: { xs: "48px", md: "88px" },
              fontWeight: 300,

              lineHeight: { xs: "62px", md: "95px" },
            }}
          >
            Future of Shopping
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          {/* <Button
            variant="outlined"
            color="#FFFFFF"
            onClick={handleWatchDemoClick}
            sx={{
              borderRadius: "10px",
              border: "1px solid #FFFFFF",
              textTransform: "none",
            }}
          >
            Watch Demo
          </Button> */}
          <Button
            onClick={() => setJoinBetaOpen(true)}
            variant="outlined"
            sx={{
              borderRadius: "12px",
              border: "1px solid #FFFFFF",
              background: `
                 linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                 linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                 radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
              color: "#fff",
              textTransform: "none",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "&:hover": {
                transform: "scale(1.05)",
                background: `
                   linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                   linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                   radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
              },
            }}
          >
            Join Beta Program
          </Button>
        </Box>
      </Container>
      <JoinBetaDialog
        open={joinBetaOpen}
        onClose={() => setJoinBetaOpen(false)}
      />
    </>
  );
};

export default JoinBetaSection;
