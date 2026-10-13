import React, { useRef } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Divider,
} from "@mui/material";
import { useState, useEffect } from "react";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import CloseIcon from "@mui/icons-material/Close";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import SendRoundedIcon from "@mui/icons-material/SendRounded";


const contactFieldStyles = {
  "& .MuiInputLabel-root": {
    color: "#999",
    fontSize: "0.85rem",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#ff6b50",
  },
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    fontSize: "0.85rem",
    borderRadius: "10px",
    backgroundColor: "rgba(255,255,255,0.02)",
    "& fieldset": {
      borderColor: "#35353d",
    },
    "&:hover fieldset": {
      borderColor: "#666",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#ff4d2d",
    },
  },
};


const Contact = () => {
  const [showBtn, setShowBtn] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const bgRef = useRef(null);

  const handleContactSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio Contact - ${formData.name}`);

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`,
    );

    // Replace with your actual email address.
    window.location.href = `mailto:swatikamlakar2005@gmail.com?subject=${subject}&body=${body}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBtn(window.scrollY > 300); // show after scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <>
      <Box
        sx={{
          minHeight: {
            xs: "auto",
            md: "80vh",
          },
          bgcolor: "#0b0b0d",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(115, 114, 114, 0.5)",
          px: { xs: 2, sm: 3, md: 0 },
          py: { xs: 6, md: 0 },
        }}
      >
        <Box
          sx={{
            width: {
              xs: "100%",
              sm: "90%",
              md: "60%",
            },
            minHeight: {
              xs: "auto",
              md: "10px",
            },
            bgcolor: "#000000",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            py: {
              xs: 5,
              md: "40px",
            },
            px: {
              xs: 2,
              md: 4,
            },
            borderRadius: "20px",
            borderBottom: "2px solid rgba(115, 114, 114, 0.5)",
            borderRight: "2px solid rgba(115, 114, 114, 0.5)",
            borderLeft: "2px solid rgba(115, 114, 114, 0.5)",
          }}
        >
          <Box
            ref={bgRef}
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 0, // 🔥 below glow
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
          {/* 🔥 White Blur Patches */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              pointerEvents: "none",
            }}
          >
            {/* Top Left Glow */}
            <Box
              sx={{
                position: "absolute",
                top: "-100px",
                left: "400%",
                width: "80px",
                height: "80px",
                background: "rgba(233, 223, 223, 0.10)",
                filter: "blur(120px)",
                borderRadius: "50%",
              }}
            />

            {/* Middle Glow */}
            <Box
              sx={{
                position: "absolute",
                top: "10%",
                left: "%",
                transform: "translate(-50%, -50%)",
                width: "200px",
                height: "500px",
                background: "rgba(160, 157, 157, 0.23)",
                filter: "blur(100px)",
                borderRadius: "50%",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                top: "10%",
                left: "80%",
                transform: "translate(-50%, -50%)",
                width: "100px",
                height: "500px",
                background: "rgba(160, 157, 157, 0.23)",
                filter: "blur(100px)",
                borderRadius: "50%",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "-0.5px",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                    md: "3rem",
                  },
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
              >
                Have an idea?
              </Typography>
              <Typography
                sx={{
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                    md: "3rem",
                  },
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
              >
                Let's work together
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "grey",
                fontSize: {
                  xs: "0.9rem",
                  md: "1rem",
                },
                px: { xs: 1, md: 0 },
              }}
            >
              We'll hit you up within 12 hours to get things moving!
            </Typography>
            <Box>
              <Button
                onClick={() => setContactOpen(true)}
                variant="contained"
                endIcon={
                  <NorthEastIcon
                    className="arrowIcon"
                    sx={{ transition: "transform 0.3s ease" }}
                  />
                }
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "10px",
                  px: { xs: 2.5, md: 3 },
                  py: { xs: 1, md: 1.2 },
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  bgcolor: "#ff4d2d",
                  "&:hover": {
                    bgcolor: "#e94327",
                  },
                  "&:hover .arrowIcon": {
                    transform: "rotate(45deg)",
                  },
                }}
              >
                Let's Talk
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {showBtn && (
        <Box
          onClick={scrollToTop}
          sx={{
            position: "fixed",
            bottom: 30,
            right: 30,
            width: 45,
            height: 45,
            borderRadius: "50%",
            bgcolor: "#ff4d2d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 1000,
            boxShadow: "0 10px 25px rgba(255,77,45,0.4)",
            transition: "all 0.3s ease",

            "&:hover": {
              transform: "translateY(-4px) scale(1.1)",
              bgcolor: "#ff6a4a",
            },
          }}
        >
          <KeyboardArrowUpIcon />
        </Box>
      )}
      <Dialog
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            bgcolor: "#111114",
            color: "#fff",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.1)",
            backgroundImage:
              "radial-gradient(ellipse at top right, rgba(255,77,45,0.12), transparent 55%)",
            m: 2,
          },
        }}
      >
        {/* Header */}
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            pt: 3,
            pb: 1,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#ff6b50",
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: 2,
                mb: 1,
              }}
            >
              Get in touch
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1.5rem", sm: "1.8rem" },
                fontWeight: 700,
              }}
            >
              Let's work together.
            </Typography>
          </Box>

          <IconButton
            onClick={() => setContactOpen(false)}
            sx={{
              color: "#aaa",
              "&:hover": {
                bgcolor: "#25252b",
                color: "#fff",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ px: 3, py: 2 }}>
          <Typography
            sx={{
              color: "#a1a1aa",
              fontSize: "0.88rem",
              lineHeight: 1.8,
              mb: 2.5,
            }}
          >
            Have a project, opportunity, or just want to connect? I'd love to
            hear from you.
          </Typography>

          {/* Contact Links */}
          <Stack spacing={1.2} sx={{ mb: 2.5 }}>
            <Box
              component="a"
              href="mailto:YOUR_EMAIL@gmail.com"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 1.5,
                borderRadius: "10px",
                bgcolor: "#1a1a1f",
                color: "#fff",
                textDecoration: "none",
                "&:hover": {
                  bgcolor: "#242126",
                },
              }}
            >
              <EmailOutlinedIcon sx={{ color: "#ff6045" }} />
              <Box>
                <Typography sx={{ fontSize: "0.7rem", color: "#999" }}>
                  Email
                </Typography>
                <Typography
                  sx={{ fontSize: "0.85rem", overflowWrap: "anywhere" }}
                >
                  swatikamlakar2005@gmail.com
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 1.2 }}>
              <Button
                component="a"
                href="https://github.com/yugas1105"
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GitHubIcon />}
                variant="outlined"
                fullWidth
                sx={{
                  color: "#eee",
                  borderColor: "#35353d",
                  textTransform: "none",
                  py: 1.1,
                  borderRadius: "10px",
                }}
              >
                GitHub
              </Button>

              <Button
                component="a"
                href="https://linkedin.com/in/swati-sonawane-11nov2005"
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<LinkedInIcon />}
                variant="outlined"
                fullWidth
                sx={{
                  color: "#eee",
                  borderColor: "#35353d",
                  textTransform: "none",
                  py: 1.1,
                  borderRadius: "10px",
                }}
              >
                LinkedIn
              </Button>
            </Box>
          </Stack>

          <Divider sx={{ borderColor: "#29292f", mb: 2.5 }} />

          {/* Contact Form */}
          <Typography sx={{ fontSize: "0.95rem", fontWeight: 600, mb: 1.5 }}>
            Send me a message
          </Typography>

          <Box component="form" onSubmit={handleContactSubmit}>
            <Stack spacing={1.5}>
              <TextField
                fullWidth
                required
                size="small"
                label="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                sx={contactFieldStyles}
              />

              <TextField
                fullWidth
                required
                size="small"
                type="email"
                label="Your Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                sx={contactFieldStyles}
              />

              <TextField
                fullWidth
                required
                multiline
                minRows={3}
                maxRows={5}
                size="small"
                label="Your Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                sx={contactFieldStyles}
              />

              <Button
                type="submit"
                variant="contained"
                endIcon={<SendRoundedIcon />}
                sx={{
                  bgcolor: "#ff4d2d",
                  color: "#fff",
                  textTransform: "none",
                  fontWeight: 600,
                  py: 1.2,
                  borderRadius: "10px",
                  "&:hover": {
                    bgcolor: "#e94327",
                  },
                }}
              >
                Send Message
              </Button>
            </Stack>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Typography sx={{ color: "#777", fontSize: "0.72rem" }}>
            Usually happy to connect and discuss new opportunities.
          </Typography>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Contact;
