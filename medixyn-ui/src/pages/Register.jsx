import { Box, Button, TextField, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function Register() {
  return (
    <Box sx={pageStyle}>
      <Box sx={cardStyle}>
        <BrandPanel />

        <Box sx={formSideStyle}>
          <Box sx={{ width: "100%", maxWidth: 420 }}>
            <Typography sx={formTitleStyle}>Create Account</Typography>

            <Typography sx={formSubtitleStyle}>
              Register to get started with Medixyn
            </Typography>

            <TextField
              fullWidth
              placeholder="Full name"
              variant="outlined"
              sx={inputStyle}
            />

            <TextField
              fullWidth
              placeholder="Email address"
              variant="outlined"
              sx={inputStyle}
            />

            <TextField
              fullWidth
              placeholder="Password"
              type="password"
              variant="outlined"
              sx={inputStyle}
            />

            <Button fullWidth variant="contained" sx={buttonStyle}>
              Register
            </Button>

            <Typography sx={bottomTextStyle}>
              Already have an account?{" "}
              <Link to="/" style={linkStyle}>
                Login
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function BrandPanel() {
  return (
    <Box sx={brandSideStyle}>
      <Box>
        <Typography sx={logoStyle}>
          MEDI<Box component="span">XYN</Box>
        </Typography>

        <Box sx={logoLineStyle} />
      </Box>

      <Box sx={{ mt: 7 }}>
        <Typography sx={disclaimerTitleStyle}>Disclaimer:</Typography>

        <Typography sx={disclaimerTextStyle}>
          Medixyn provides preliminary health screening only and is not a
          substitute for professional medical advice, diagnosis, or treatment.
          Always consult a licensed healthcare professional for medical
          concerns.
        </Typography>
      </Box>
    </Box>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#101820",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  px: 3,
  fontFamily: "'Plus Jakarta Sans', Inter, Arial, sans-serif",
};

const cardStyle = {
  width: "100%",
  maxWidth: 980,
  minHeight: 520,
  background: "#18242D",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "0.85fr 1.15fr" },
  overflow: "hidden",
  boxShadow: "0 22px 50px rgba(0,0,0,0.32)",
};

const brandSideStyle = {
  p: { xs: 4, md: 5 },
  background: "linear-gradient(145deg, #031F47 0%, #064E8D 100%)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const formSideStyle = {
  p: { xs: 4, md: 6 },
  background:
    "radial-gradient(circle at top right, rgba(6,78,141,0.16), transparent 32%), #1B2731",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const logoStyle = {
  color: "#FFFFFF",
  fontFamily: "'Orbitron', sans-serif",
  fontSize: { xs: "36px", md: "48px" },
  fontWeight: 800,
  letterSpacing: "-1px",
  lineHeight: 1,
  position: "relative",
  width: "fit-content",
  textShadow: "0 10px 25px rgba(0,0,0,0.25)",

  "& span": {
    color: "#9ED0FF",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: "45%",
    width: "42%",
    height: "4px",
    background: "#9ED0FF",
    opacity: 0.9,
  },
};

const logoLineStyle = {
  width: 92,
  height: 4,
  mt: 1.6,
  borderRadius: "20px",
  background: "#9ED0FF",
};

const disclaimerTitleStyle = {
  color: "#DCEBFA",
  fontSize: "14px",
  fontWeight: 800,
};

const disclaimerTextStyle = {
  mt: 1,
  color: "#C7D8E8",
  fontSize: "14px",
  lineHeight: 1.8,
  maxWidth: 390,
};

const formTitleStyle = {
  color: "#FFFFFF",
  fontSize: "32px",
  fontWeight: 800,
  textAlign: "center",
  mb: 1,
  letterSpacing: "-1px",
};

const formSubtitleStyle = {
  color: "#A9BBCB",
  fontSize: "15px",
  textAlign: "center",
  mb: 4,
};

const inputStyle = {
  mb: 2,
  backgroundColor: "#263743",
  borderRadius: "10px",

  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    height: 52,
    color: "#FFFFFF",
    fontSize: "15px",

    "& fieldset": {
      borderColor: "#344A58",
    },

    "&:hover fieldset": {
      borderColor: "#516A7B",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#0A65AF",
    },
  },

  "& input::placeholder": {
    color: "#8FA1AF",
    opacity: 1,
  },
};

const buttonStyle = {
  height: 52,
  borderRadius: "10px",
  background: "linear-gradient(135deg, #031F47, #064E8D)",
  textTransform: "none",
  fontSize: "15px",
  fontWeight: 800,
  boxShadow: "none",
  mt: 1,

  "&:hover": {
    background: "linear-gradient(135deg, #04285A, #07599F)",
    boxShadow: "0 10px 22px rgba(6,78,141,0.3)",
  },
};

const bottomTextStyle = {
  mt: 3,
  textAlign: "center",
  color: "#A9BBCB",
  fontSize: "14px",
};

const linkStyle = {
  color: "#6EB6FF",
  textDecoration: "none",
  fontWeight: 800,
};

export default Register;