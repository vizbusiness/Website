import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LogoIcon from "../../assets/images/Logo.svg";

const Logo = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <>
    <Box
      onClick={handleLogoClick}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: {xs:"35px",sm:"48px"},
        width: {xs:"75px",sm:"97px"},
        cursor: "pointer",
        transition: "transform 0.2s ease-in-out",
        "&:hover": {
          transform: "scale(1.05)",
        },
      }}
    >
      <img 
        src={LogoIcon} 
        alt="VISUALIZE" 
        style={{ 
          height: "100%", 
          width: "100%", 
          objectFit: "contain" 
        }} 
      />
    </Box>
    </>
  );
};

export default Logo;
