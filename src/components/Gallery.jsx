import { Box, Typography, Button } from "@mui/material";
import foodkartCustomer from "../assets/foodkart-customer.png";
import foodkartAdmin from "../assets/foodkart-admin.png";
import prashikshan from "../assets/prashikshan.png";
import swachhPolymers from "../assets/swachh-polymers.png";
import inventoryERP from "../assets/inventory-erp.png";
import workspace from "../assets/workspace-gallery-professional.webp";
import NorthEastIcon from "@mui/icons-material/NorthEast";

const images = [
  {
    src: foodkartCustomer,
    title: "FoodKart Customer",
    subtitle: "Building real-world products",
    alt: "FoodKart customer food ordering application",
  },
  {
    src: foodkartAdmin,
    title: "FoodKart Admin",
    subtitle: "Managing applications",
    alt: "FoodKart admin dashboard",
  },
  {
    src: prashikshan,
    title: "Prashikshan",
    subtitle: "Connecting students and industries",
    alt: "Prashikshan internship management platform",
  },
  {
    src: swachhPolymers,
    title: "Swachh Polymers",
    subtitle: "Building digital business experiences",
    alt: "Swachh Polymers business website",
  },
  {
    src: inventoryERP,
    title: "Inventory ERP",
    subtitle: "Solving business problems",
    alt: "Accounting and inventory management application",
  },
  {
    src: workspace,
    title: "My Workspace",
    subtitle: "Where ideas become code",
    alt: "Professional developer workstation",
  },
];

const Gallery = () => {
  const loopImages = [...images, ...images];

  return (
    <Box
      sx={{
        minHeight: {
          xs: "auto",
          md: "60vh",
        },
        bgcolor: "#0b0b0d",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        px: { xs: 2, md: 4 },
        py: { xs: 7, md: 6 },
      }}
    >
      {/* HEADING & DESCRIPTION */}

      <Box
        sx={{
          textAlign: "center",
          maxWidth: "800px",
          mb: 3,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontSize: {
              xs: "2rem",
              sm: "2.5rem",
              md: "3rem",
            },
            fontWeight: 600,
            background:
              "linear-gradient(0deg, rgba(166,164,159,1) 34%, rgba(255,255,255,1) 79%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Beyond The Code.
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            color: "rgb(160, 160, 158)",
            mt: 2,
            px: { xs: 1, md: 0 },
            fontSize: {
              xs: "0.9rem",
              md: "1rem",
            },
            lineHeight: 1.8,
          }}
        >
          A glimpse into the projects I build, ideas I explore, and experiences
          that shape my journey as a developer.
        </Typography>
      </Box>

      {/* VIEW MORE BUTTON */}

      <Button
        href="#work"
        variant="contained"
        endIcon={<NorthEastIcon className="arrowIcon" />}
        sx={{
          textTransform: "none",
          fontWeight: 600,
          borderRadius: "10px",
          mb: { xs: 5, md: 7 },
          px: { xs: 2.5, md: 3 },
          py: { xs: 1, md: 1.2 },
          bgcolor: "#ff4d2d",
          color: "#fff",
          "&:hover": {
            bgcolor: "#e84327",
          },
          "&:hover .arrowIcon": {
            transform: "rotate(45deg) translateY(2px)",
          },
          "& .arrowIcon": {
            transition: "transform 0.3s ease",
          },
        }}
      >
        View Projects
      </Button>

      {/* IMAGE SLIDER */}

      <Box
        sx={{
          width: "100%",
          position: "relative",
          overflow: "hidden",

          // LEFT & RIGHT GRADIENT EDGES

          "&::before, &::after": {
            content: '""',
            position: "absolute",
            top: 0,
            width: { xs: "35px", md: "100px" },
            height: "100%",
            zIndex: 2,
            pointerEvents: "none",
          },

          "&::before": {
            left: 0,
            background: "linear-gradient(to right, #0b0b0d, transparent)",
          },

          "&::after": {
            right: 0,
            background: "linear-gradient(to left, #0b0b0d, transparent)",
          },

          // PAUSE ANIMATION ON HOVER

          "&:hover .gallery-track": {
            animationPlayState: "paused",
          },
        }}
      >
        <Box
          className="gallery-track"
          sx={{
            display: "flex",
            gap: { xs: 2, md: 2.5 },
            width: "max-content",
            animation: {
              xs: "scroll 22s linear infinite",
              md: "scroll 30s linear infinite",
            },
            willChange: "transform",
          }}
        >
          {loopImages.map((item, i) => (
            <Box
              key={`${item.src}-${i}`}
              sx={{
                width: {
                  xs: "260px",
                  sm: "320px",
                  md: "420px",
                },
                flexShrink: 0,
                position: "relative",
                overflow: "hidden",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "border-color 0.4s ease",

                "&:hover": {
                  borderColor: "#ff4d2d",
                },

                "&:hover img": {
                  transform: "scale(1.05)",
                },

                "&:hover .gallery-caption": {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              }}
            >
              {/* IMAGE */}

              <Box
                component="img"
                src={item.src}
                alt={item.alt}
                loading="lazy"
                sx={{
                  display: "block",
                  width: "100%",
                  height: {
                    xs: "210px",
                    sm: "260px",
                    md: "340px",
                  },
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
              />

              {/* DARK OVERLAY & CAPTION */}

              <Box
                className="gallery-caption"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  boxSizing: "border-box",
                  p: { xs: 2, md: 2.5 },
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
                  opacity: { xs: 1, md: 0 },
                  transform: {
                    xs: "translateY(0)",
                    md: "translateY(10px)",
                  },
                  transition: "all 0.35s ease",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "#fff",
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#c5c5c5",
                    mt: 0.5,
                  }}
                >
                  {item.subtitle}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ANIMATION */}

      <style>
        {`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }

            100% {
              transform: translateX(-50%);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .gallery-track {
              animation: none !important;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default Gallery;
