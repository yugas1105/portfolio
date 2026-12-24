import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import prashant from "../assets/Prashant.jpg";
import swachh from "../assets/Swachh.png";

const experiences = [
  {
    title: "Prashant Publications",
    image: prashant,
    category: "Frontend Development",

    description:
      "Contributed to the development of a professional e-commerce website, focusing primarily on frontend development and user experience.",

    liveLink: "https://prashantebooks.com/",
  },

  {
    title: "Swachh Polymers",
    image: swachh,
    category: "Business Website",

    description:
      "A professional corporate website designed to showcase products, services, and company information while strengthening the brand's digital presence.",

    liveLink: "https://swachhpolymers.com/",
  },
];

const cardStyle = {
  position: "relative",
  borderRadius: "20px",
  overflow: "hidden",
  cursor: "pointer",
  bgcolor: "#111114",
  border: "1px solid rgba(255,255,255,0.08)",
  transition: "all 0.4s ease",
  height: "100%",

  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: `
      0 0 30px rgba(245,240,239,0.15),
      0 10px 40px rgba(50,50,50,0.6)
    `,
  },

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "20px",
    padding: "1px",
    background: "linear-gradient(120deg, transparent, #ff4d2d, transparent)",
    WebkitMask:
      "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    opacity: 0,
    transition: "0.4s",
  },

  "&:hover::before": {
    opacity: 1,
  },

  "&:hover .experience-image": {
    transform: "scale(1.05)",
  },
};

const Experience = () => {
  const [selectedExperience, setSelectedExperience] = React.useState(null);

  return (
    <Box
      id="experience"
      sx={{
        bgcolor: "#0b0b0d",
        color: "#fff",
        py: { xs: 6, md: 4 },
        px: { xs: 2, sm: 4, md: 8, lg: 12 },
      }}
    >
      {/* Heading */}
      <Box textAlign="center" mb={{ xs: 5, md: 6 }}>
        <Typography
          sx={{
            fontSize: { xs: "2rem", md: "3rem" },
            fontWeight: 600,
            background:
              "linear-gradient(0deg, rgba(166,164,159,1) 34%, rgba(255,255,255,1) 79%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Professional Experience
        </Typography>

        <Typography
          sx={{
            color: "#a0a0a0",
            mt: 1,
            fontSize: { xs: "14px", md: "16px" },
          }}
        >
          Explore my professional journey, contributions, and development
          experience.
        </Typography>
      </Box>

      {/* Experience Grid */}
      <Grid container spacing={{ xs: 3, md: 4 }}>
        {experiences.map((experience, index) => (
          <Grid key={index} size={{ xs: 12, md: 6 }}>
            <Card sx={cardStyle}>
              {/* Image */}
              <Box
                onClick={() => setSelectedExperience(experience)}
                sx={{
                  position: "relative",
                  height: {
                    xs: 280,
                    sm: 350,
                    md: 380,
                    lg: 380,
                  },
                  overflow: "hidden",
                }}
              >
                <Box
                  component="img"
                  src={experience.image}
                  alt={experience.title}
                  className="experience-image"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "0.6s ease",
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)",
                  }}
                />

                <Typography
                  sx={{
                    position: "absolute",
                    bottom: 20,
                    left: 20,
                    right: 20,
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: {
                      xs: "1.2rem",
                      md: "1.5rem",
                    },
                    zIndex: 2,
                    textShadow: "0 2px 10px rgba(0,0,0,0.8)",
                  }}
                >
                  {experience.title}
                </Typography>
              </Box>

              {/* Content */}
              <CardContent
                sx={{
                  p: { xs: 2, md: 3 },
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Chip
                  label={experience.category}
                  variant="outlined"
                  size="small"
                  sx={{
                    width: "fit-content",
                    mb: 2,
                    color: "#fff",
                    borderColor: "#666",
                  }}
                />

                <Typography
                  sx={{
                    opacity: 0.75,
                    lineHeight: 1.7,
                    color: "#b0b0b0",
                    fontSize: {
                      xs: "13px",
                      md: "14px",
                    },
                  }}
                >
                  {experience.description}
                </Typography>

                <Button
                  component="a"
                  href={experience.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    mt: 2,
                    width: "fit-content",
                    color: "#ff4d2d",
                    textTransform: "none",
                    fontWeight: 600,
                    p: 0,
                    "&:hover": {
                      color: "#ff725c",
                      background: "transparent",
                    },
                  }}
                >
                  Visit Live Website ↗
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Experience;
