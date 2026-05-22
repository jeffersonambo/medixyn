import { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Button,
  Tooltip,
  Divider,
  InputBase,
} from "@mui/material";
import {
  Menu,
  Search,
  CalendarMonth,
  Person,
  Settings,
  Logout,
  ChevronLeft,
  Add,
  Mic,
  Send,
  ChatBubbleOutlineOutlined,
  History,
} from "@mui/icons-material";

const navItems = [
  { label: "New Chat", icon: <ChatBubbleOutlineOutlined /> },
  { label: "Search Chats", icon: <Search /> },
  { label: "Appointment", icon: <CalendarMonth /> },
  { label: "Profile", icon: <Person /> },
  { label: "Settings", icon: <Settings /> },
];

const recentChats = [
  "Skin irritation screening",
  "Headache and fever check",
  "Follow-up appointment",
];

function PatientUser() {
  const [open, setOpen] = useState(true);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        backgroundColor: "#101820",
        color: "#F4F7FA",
        fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
      }}
    >
      {/* SIDEBAR */}
      <Box
        sx={{
          width: open ? 260 : 78,
          transition: "0.25s ease",
          backgroundColor: "#151F28",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexDirection: "column",
          p: 2,
        }}
      >
        {/* LOGO */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "space-between" : "center",
            mb: 3,
            minHeight: 48,
          }}
        >
          {open && (
            <Box>
              <Typography
                sx={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 23,
                  fontWeight: 700,
                  letterSpacing: "-0.8px",
                  color: "#FFFFFF",
                  lineHeight: 1,
                  position: "relative",
                  width: "fit-content",

                  "& span": {
                    color: "#9ED0FF",
                  },

                  "&::before": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    top: "46%",
                    width: "42%",
                    height: "3px",
                    background: "#9ED0FF",
                    opacity: 0.85,
                  },
                }}
              >
                MEDI<Box component="span">XYN</Box>
              </Typography>

              <Box
                sx={{
                  width: 50,
                  height: 3,
                  mt: 1,
                  borderRadius: "20px",
                  background: "#9ED0FF",
                }}
              />
            </Box>
          )}

          <IconButton
            onClick={() => setOpen(!open)}
            sx={{
              color: "#C8D3DC",
              backgroundColor: "#1E2B36",
              borderRadius: "10px",
              "&:hover": { backgroundColor: "#263746" },
            }}
          >
            {open ? <ChevronLeft /> : <Menu />}
          </IconButton>
        </Box>

        {/* NEW CHAT BUTTON */}
        <Button
          fullWidth
          startIcon={open ? <Add /> : null}
          sx={{
            mb: 2,
            height: 42,
            borderRadius: "10px",
            background: "linear-gradient(135deg, #031F47, #064E8D)",
            color: "#fff",
            textTransform: "none",
            fontSize: 14,
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              background: "linear-gradient(135deg, #04285A, #07599F)",
            },
          }}
        >
          {open ? "New Chat" : "+"}
        </Button>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 2 }} />

        {/* NAVIGATION */}
        <Box>
          {navItems.map((item) => (
            <Tooltip
              key={item.label}
              title={!open ? item.label : ""}
              placement="right"
            >
              <Box sx={navItemStyle(open)}>
                {item.icon}

                {open && (
                  <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                    {item.label}
                  </Typography>
                )}
              </Box>
            </Tooltip>
          ))}
        </Box>

        {/* RECENTS */}
        <Box sx={{ mt: 2, flex: 1 }}>
          {open && (
            <Typography
              sx={{
                color: "#7F94A3",
                fontSize: 12,
                fontWeight: 600,
                mb: 1.2,
                px: 1.5,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Recents
            </Typography>
          )}

          {recentChats.map((chat) => (
            <Tooltip key={chat} title={!open ? chat : ""} placement="right">
              <Box sx={recentItemStyle(open)}>
                <History sx={{ fontSize: 20 }} />

                {open && (
                  <Typography
                    sx={{
                      fontSize: 13.5,
                      fontWeight: 400,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {chat}
                  </Typography>
                )}
              </Box>
            </Tooltip>
          ))}
        </Box>

        {/* LOGOUT */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: open ? 2 : 1.4,
            py: 1.2,
            borderRadius: "10px",
            color: "#FFB4B4",
            cursor: "pointer",
            justifyContent: open ? "flex-start" : "center",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.07)",
            },
          }}
        >
          <Logout sx={{ fontSize: 21 }} />
          {open && (
            <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
              Logout
            </Typography>
          )}
        </Box>
      </Box>

      {/* MAIN CONTENT */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* TOP BAR */}
        <Box
          sx={{
            height: 68,
            px: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            backgroundColor: "#101820",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography sx={{ color: "#A9BBCB", fontSize: 13.5 }}>
              Patient
            </Typography>

            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #031F47, #064E8D)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              P
            </Box>
          </Box>
        </Box>

        {/* CHAT BODY */}
        <Box
          sx={{
            flex: 1,
            px: { xs: 3, md: 5 },
            py: 5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box sx={{ width: "100%", maxWidth: 880, mt: 4 }}>
            <Typography
              sx={{
                fontSize: { xs: 30, md: 40 },
                fontWeight: 650,
                mb: 1.2,
                letterSpacing: "-1.2px",
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              How can Medixyn help today?
            </Typography>

            <Typography
              sx={{
                color: "#A9BBCB",
                mb: 5,
                fontSize: 15.5,
                textAlign: "center",
                fontWeight: 400,
              }}
            >
              Describe your symptoms or upload an image for preliminary
              screening.
            </Typography>

            {/* CHAT INPUT */}
            <Box
              sx={{
                minHeight: 78,
                backgroundColor: "#1B2731",
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: "18px",
                px: 2,
                py: 1.4,
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                boxShadow: "0 18px 45px rgba(0,0,0,0.22)",
              }}
            >
              <IconButton sx={circleButtonStyle}>
                <Add />
              </IconButton>

              <InputBase
                fullWidth
                placeholder="Message Medixyn..."
                sx={{
                  color: "#FFFFFF",
                  fontSize: 15,
                  fontWeight: 400,

                  "& input::placeholder": {
                    color: "#8FA1AF",
                    opacity: 1,
                  },
                }}
              />

              <IconButton sx={circleButtonStyle}>
                <Mic />
              </IconButton>

              <IconButton
                sx={{
                  ...circleButtonStyle,
                  background: "linear-gradient(135deg, #031F47, #064E8D)",
                  color: "#FFFFFF",

                  "&:hover": {
                    background: "linear-gradient(135deg, #04285A, #07599F)",
                  },
                }}
              >
                <Send sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>

            {/* QUICK ACTIONS */}
            <Box
              sx={{
                display: "flex",
                gap: 1.3,
                flexWrap: "wrap",
                justifyContent: "center",
                mt: 3,
              }}
            >
              {["Symptom Check", "Upload Skin Image", "Book Appointment"].map(
                (item) => (
                  <Button
                    key={item}
                    sx={{
                      borderRadius: "999px",
                      px: 2.4,
                      py: 0.9,
                      color: "#DDE8F0",
                      border: "1px solid rgba(255,255,255,0.14)",
                      textTransform: "none",
                      fontSize: 13.5,
                      fontWeight: 500,

                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.06)",
                      },
                    }}
                  >
                    {item}
                  </Button>
                )
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

const navItemStyle = (open) => ({
  display: "flex",
  alignItems: "center",
  gap: 2,
  px: open ? 2 : 1.4,
  py: 1.2,
  mb: 0.6,
  borderRadius: "10px",
  color: "#A9BBCB",
  cursor: "pointer",
  justifyContent: open ? "flex-start" : "center",
  transition: "0.2s ease",

  "& svg": {
    fontSize: 21,
  },

  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#FFFFFF",
  },
});

const recentItemStyle = (open) => ({
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  px: open ? 1.5 : 1.4,
  py: 1,
  mb: 0.4,
  borderRadius: "9px",
  color: "#8FA1AF",
  cursor: "pointer",
  justifyContent: open ? "flex-start" : "center",

  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.06)",
    color: "#FFFFFF",
  },
});

const circleButtonStyle = {
  width: 40,
  height: 40,
  borderRadius: "12px",
  color: "#C8D3DC",
  backgroundColor: "#263743",

  "&:hover": {
    backgroundColor: "#304555",
  },
};

export default PatientUser;