import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Box sx={pageStyle}>
      <Box sx={navbarStyle}>
        <Box>
          <Typography sx={clinicNameStyle}>OLASO MEDICAL CLINIC</Typography>
          <Typography sx={systemNameStyle}>powered by MEDIXYN</Typography>
        </Box>

        <Box sx={navLinksStyle}>
          <Typography sx={navItemStyle}>Home</Typography>
          <Typography sx={navItemStyle}>About</Typography>
          <Typography sx={navItemStyle}>Services</Typography>
          <Typography sx={navItemStyle}>Contact</Typography>

          <Button component={Link} to="/login" sx={loginButtonStyle}>
            Login
          </Button>
        </Box>
      </Box>

      <Box sx={heroStyle}>
        <Box sx={heroTextStyle}>
          <Typography sx={badgeStyle}>
            AI-Assisted Preliminary Screening
          </Typography>

          <Typography sx={heroTitleStyle}>
            Smarter Healthcare Screening with MEDIXYN
          </Typography>

          <Typography sx={heroSubtitleStyle}>
            MEDIXYN supports preliminary health screening through symptom input
            and image-based assessment before professional consultation.
          </Typography>

          <Box sx={buttonGroupStyle}>
            <Button component={Link} to="/login" sx={primaryButtonStyle}>
              Get Started
            </Button>

            <Button sx={secondaryButtonStyle}>Learn More</Button>
          </Box>
        </Box>

        <Box sx={imagePlaceholderStyle}>
          <Typography sx={placeholderTextStyle}>
            Insert clinic / healthcare image here
          </Typography>
        </Box>
      </Box>

      <Box sx={cardsWrapperStyle}>
        <Box sx={infoCardStyle}>
          <Box sx={iconStyle} />
          <Typography sx={cardTitleStyle}>
            Preliminary Screening
          </Typography>

          <Typography sx={cardTextStyle}>
            Helps patients provide symptoms and images for initial health
            assessment support.
          </Typography>
        </Box>

        <Box sx={infoCardStyle}>
          <Box sx={iconStyle} />
          <Typography sx={cardTitleStyle}>
            AI-Powered Assistance
          </Typography>

          <Typography sx={cardTextStyle}>
            Uses intelligent screening support to guide users before consulting
            healthcare professionals.
          </Typography>
        </Box>

        <Box sx={infoCardStyle}>
          <Box sx={iconStyle} />
          <Typography sx={cardTitleStyle}>
            Professional Consultation
          </Typography>

          <Typography sx={cardTextStyle}>
            MEDIXYN is only a support tool and does not replace licensed
            medical professionals.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#FFFFFF",
  fontFamily: "'Plus Jakarta Sans', Inter, Arial, sans-serif",
};

const navbarStyle = {
  height: 86,
  px: { xs: 3, md: 8 },
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "#FFFFFF",
  borderBottom: "1px solid #E5E7EB",
  position: "sticky",
  top: 0,
  zIndex: 10,
};

const clinicNameStyle = {
  color: "#031F47",
  fontSize: { xs: "18px", md: "24px" },
  fontWeight: 800,
  letterSpacing: "1px",
};

const systemNameStyle = {
  color: "#064E8D",
  fontSize: "13px",
  fontWeight: 700,
  mt: 0.3,
};

const navLinksStyle = {
  display: { xs: "none", md: "flex" },
  alignItems: "center",
  gap: 3,
};

const navItemStyle = {
  color: "#4B5C6B",
  fontSize: "14px",
  fontWeight: 700,
  cursor: "pointer",

  "&:hover": {
    color: "#064E8D",
  },
};

const loginButtonStyle = {
  background: "linear-gradient(135deg, #031F47, #064E8D)",
  color: "#FFFFFF",
  px: 3,
  py: 1,
  borderRadius: "10px",
  textTransform: "none",
  fontWeight: 800,

  "&:hover": {
    background: "linear-gradient(135deg, #04285A, #07599F)",
  },
};

const heroStyle = {
  px: { xs: 3, md: 8 },
  py: { xs: 7, md: 10 },
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
  gap: 6,
  alignItems: "center",
};

const heroTextStyle = {
  maxWidth: 620,
};

const badgeStyle = {
  display: "inline-block",
  background: "rgba(6,78,141,0.08)",
  color: "#064E8D",
  px: 2,
  py: 1,
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: 800,
  mb: 3,
};

const heroTitleStyle = {
  color: "#031F47",
  fontSize: { xs: "40px", md: "64px" },
  fontWeight: 900,
  lineHeight: 1.05,
  letterSpacing: "-2px",
};

const heroSubtitleStyle = {
  color: "#5B7083",
  fontSize: { xs: "16px", md: "18px" },
  lineHeight: 1.8,
  mt: 3,
  maxWidth: 560,
};

const buttonGroupStyle = {
  display: "flex",
  gap: 2,
  mt: 4,
  flexWrap: "wrap",
};

const primaryButtonStyle = {
  background: "linear-gradient(135deg, #031F47, #064E8D)",
  color: "#FFFFFF",
  px: 4,
  py: 1.4,
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "15px",
  fontWeight: 800,

  "&:hover": {
    background: "linear-gradient(135deg, #04285A, #07599F)",
  },
};

const secondaryButtonStyle = {
  border: "2px solid #064E8D",
  color: "#064E8D",
  px: 4,
  py: 1.2,
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "15px",
  fontWeight: 800,

  "&:hover": {
    background: "rgba(6,78,141,0.06)",
  },
};

const imagePlaceholderStyle = {
  minHeight: { xs: 300, md: 430 },
  borderRadius: "28px",
  background:
    "linear-gradient(145deg, rgba(3,31,71,0.06), rgba(6,78,141,0.08)), #F8FBFF",
  border: "2px dashed #AFC3D6",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 24px 50px rgba(3,31,71,0.08)",
};

const placeholderTextStyle = {
  color: "#6E8193",
  fontSize: "15px",
  fontWeight: 700,
  textAlign: "center",
};

const cardsWrapperStyle = {
  px: { xs: 3, md: 8 },
  pb: 10,
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
  gap: 3,
};

const infoCardStyle = {
  background: "#FFFFFF",
  borderRadius: "22px",
  p: 4,
  border: "1px solid #E4ECF3",
  boxShadow: "0 18px 35px rgba(3,31,71,0.05)",
};

const iconStyle = {
  width: 46,
  height: 46,
  borderRadius: "14px",
  background: "linear-gradient(135deg, #031F47, #064E8D)",
  mb: 2,
};

const cardTitleStyle = {
  color: "#031F47",
  fontSize: "20px",
  fontWeight: 800,
  mb: 1,
};

const cardTextStyle = {
  color: "#5B7083",
  fontSize: "14px",
  lineHeight: 1.8,
};

export default Home;