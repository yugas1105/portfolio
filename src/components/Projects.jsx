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

import foodImg from "../assets/Food.png";
import accounting from "../assets/Accounting.png";
import internship from "../assets/Internship.png";

const projects = [
  {
    title: "Prashikshan",
    image: internship,
    category: "Full Stack Web Application",

    description:
      "A comprehensive internship and training management platform that connects students, colleges, and organizations while simplifying the internship application and tracking process.",

    tagline:
      "Bridging the gap between students and career opportunities through a unified digital platform.",

    overview:
      "Developed a full-stack internship management system that enables students to discover opportunities, apply for internships, track application status, and manage their profiles. The platform also provides organizations with tools to post internships, review applications, and manage candidates efficiently.",

    problem:
      "Students often struggle to find relevant internship opportunities, while organizations face challenges in managing applications through scattered communication channels and manual processes.",

    solution:
      "Built a centralized platform that streamlines internship discovery, application management, candidate tracking, and communication between students and recruiters.",

    features: [
      "Student Registration & Profile Management",
      "Internship Listings & Search",
      "Online Application Submission",
      "Application Status Tracking",
      "Company Dashboard",
      "Internship Posting & Management",
      "Candidate Review System",
      "Responsive User Interface",
    ],

    impact: [
      "Simplified internship application process",
      "Improved accessibility to career opportunities",
      "Reduced manual recruitment efforts",
      "Enhanced collaboration between students and organizations",
    ],

    technologies: [
      "React.js",
      "Material UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
    ],

    duration: "2 Months",

    role: "Full Stack Developer",

    liveLinks: [],

    githubLinks: [
      {
        label: "GitHub",
        url: "https://github.com/yugas1105/internship_project",
      },
    ],
  },

  {
    title: "Food Ordering App",
    image: foodImg,
    category: "Full Stack",

    description:
      "A modern food ordering platform that enables customers to explore menus, place orders, make secure online payments, and track their orders seamlessly.",

    tagline:
      "Delivering a seamless digital dining experience with real-time ordering and management.",

    overview:
      "Developed a full-stack food ordering application designed to streamline restaurant operations and enhance customer experience. The platform provides an intuitive interface for browsing food categories, managing carts, placing orders, and tracking order status, while administrators can efficiently manage products, customers, and orders through a dedicated dashboard.",

    problem:
      "Many local restaurants rely on manual order management, resulting in inefficient workflows, delayed order processing, and limited visibility into customer activities.",

    solution:
      "Built a centralized web application with role-based access, secure authentication, order management, and integrated online payments to automate restaurant operations.",

    features: [
      "Secure JWT Authentication",
      "Role-Based User & Admin Access",
      "Dynamic Menu & Category Management",
      "Shopping Cart Functionality",
      "Order Tracking",
      "Razorpay Payment Integration",
      "Customer & Order Management Dashboard",
      "Responsive Mobile-Friendly Design",
    ],

    impact: [
      "Automated restaurant order management",
      "Improved customer ordering experience",
      "Reduced manual operational workload",
      "Enhanced order tracking and transparency",
    ],

    technologies: [
      "React.js",
      "Redux Toolkit",
      "Material UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay",
    ],

    duration: "3 Months",

    role: "Full Stack Developer",

    liveLinks: [
      {
        label: "Customer Panel",
        url: "https://food-kart-murex.vercel.app/",
      },
      {
        label: "Admin Panel",
        url: "https://food-kart-admin.vercel.app/admin",
      },
    ],

    githubLinks: [
      {
        label: "Customer Source",
        url: "https://github.com/yugas1105/food-customer",
      },
      {
        label: "Admin Source",
        url: "https://github.com/yugas1105/food-admin",
      },
      {
        label: "Backend Source",
        url: "https://github.com/yugas1105/food-server",
      },
    ],
  },

  {
    title: "Accounting System",
    image: accounting,
    category: "Full Stack",

    description:
      "A comprehensive accounting and inventory management system designed to streamline financial operations, stock management, and business reporting through a centralized digital platform.",

    tagline:
      "Simplifying business finance, inventory tracking, and decision-making through automation.",

    overview:
      "Developed a full-stack accounting and inventory management solution that enables businesses to manage products, stock levels, sales, purchases, customers, vendors, and financial records from a single dashboard. The system provides real-time insights through analytics and reports.",

    problem:
      "Small and medium-sized businesses often rely on spreadsheets and manual processes to manage inventory and financial records, leading to errors, inefficiencies, and limited visibility into business performance.",

    solution:
      "Built a centralized platform that automates inventory tracking, transaction management, financial reporting, and business analytics while providing secure role-based access.",

    features: [
      "Inventory & Stock Management",
      "Sales & Purchase Tracking",
      "Customer & Vendor Management",
      "Role-Based Authentication",
      "Financial Reports & Analytics",
      "Dashboard with Business Insights",
      "Transaction History Management",
      "Responsive Admin Interface",
    ],

    impact: [
      "Reduced manual accounting efforts",
      "Improved inventory visibility and control",
      "Enabled data-driven business decisions",
      "Centralized financial and operational records",
    ],

    technologies: [
      "React.js",
      "Material UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
      "Chart.js",
    ],

    duration: "4 Months",

    role: "Full Stack Developer",

    liveLinks: [],

    githubLinks: [
      {
        label: "GitHub",
        url: "https://github.com/yugas1105/smart-accounting-system",
      },
    ],
  },
];

// Card Styling
const cardStyle = {
  position: "relative",
  borderRadius: "18px",
  overflow: "hidden",
  cursor: "pointer",
  bgcolor: "#111114",
  border: "1px solid rgba(255,255,255,0.08)",
  transition: "all 0.4s ease",
  height: "100%",
  display: "flex",
  flexDirection: "column",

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
    borderRadius: "18px",
    padding: "1px",
    background: "linear-gradient(120deg, transparent, #ff4d2d, transparent)",
    WebkitMask:
      "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    opacity: 0,
    transition: "0.4s",
    pointerEvents: "none",
  },

  "&:hover::before": {
    opacity: 1,
  },

  "&:hover .project-image": {
    transform: "scale(1.05)",
  },
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = React.useState(null);

  return (
    <Box
      id="projects"
      sx={{
        bgcolor: "#0b0b0d",
        color: "#fff",
        py: { xs: 6, md: 5 },
        px: { xs: 2, sm: 4, md: 6, lg: 10, xl: 14 },
      }}
    >
      {/* Heading */}
      <Box textAlign="center" mb={{ xs: 4, md: 5 }}>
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
          Featured Projects
        </Typography>

        <Typography
          sx={{
            color: "#a0a0a0",
            mt: 1,
            fontSize: { xs: "13px", md: "15px" },
          }}
        >
          Explore my projects to experience innovative design and development.
        </Typography>
      </Box>

      {/* Projects Grid */}
      <Grid container spacing={{ xs: 2.5, md: 3 }}>
        {projects.map((project, index) => (
          <Grid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
            }}
          >
            <Card sx={cardStyle}>
              {/* Image */}
              <Box
                onClick={() => setSelectedProject(project)}
                sx={{
                  position: "relative",
                  height: {
                    xs: 240,
                    sm: 230,
                    md: 210,
                    lg: 240,
                  },
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Box
                  component="img"
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "0.6s ease",
                  }}
                />

                {/* Gradient Overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)",
                  }}
                />

                {/* Project Title */}
                <Typography
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    right: 16,
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: {
                      xs: "1.15rem",
                      md: "1.2rem",
                    },
                    zIndex: 2,
                    textShadow: "0 2px 10px rgba(0,0,0,0.8)",
                  }}
                >
                  {project.title}
                </Typography>
              </Box>

              {/* Content */}
              <CardContent
                sx={{
                  p: { xs: 2, md: 2 },
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                }}
              >
                <Chip
                  label={project.category}
                  variant="outlined"
                  size="small"
                  sx={{
                    width: "fit-content",
                    mb: 1.5,
                    color: "#fff",
                    borderColor: "#666",
                    fontSize: "0.68rem",
                    height: 23,
                  }}
                />

                <Typography
                  sx={{
                    opacity: 0.75,
                    lineHeight: 1.65,
                    color: "#b0b0b0",
                    fontSize: {
                      xs: "13px",
                      md: "13px",
                    },

                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.description}
                </Typography>

                <Button
                  onClick={() => setSelectedProject(project)}
                  sx={{
                    mt: "auto",
                    pt: 1.5,
                    width: "fit-content",
                    color: "#ff4d2d",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    p: 0,
                  }}
                >
                  View Project →
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Project Dialog */}
      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        maxWidth={false}
        fullWidth
        BackdropProps={{
          sx: {
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(0,0,0,0.72)",
          },
        }}
        PaperProps={{
          sx: {
            bgcolor: "#111114",
            color: "#fff",
            width: "min(900px, 94vw)",
            maxWidth: "900px",
            height: { xs: "auto", md: "min(650px, 88vh)" },
            maxHeight: "88vh",
            overflow: "hidden",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
          },
        }}
      >
        {selectedProject && (
          <>
            {/* Header */}
            <Box
              sx={{
                px: { xs: 2, md: 3 },
                py: 2,
                pr: 7,
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                position: "relative",
                flexShrink: 0,
              }}
            >
              <IconButton
                onClick={() => setSelectedProject(null)}
                size="small"
                sx={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  color: "#aaa",
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>

              <Chip
                label={selectedProject.category}
                size="small"
                sx={{
                  bgcolor: "rgba(255,77,45,0.12)",
                  color: "#ff6b50",
                  fontSize: "0.7rem",
                  height: 23,
                  mb: 1,
                }}
              />

              <Typography
                sx={{
                  fontSize: { xs: "1.2rem", md: "1.55rem" },
                  fontWeight: 700,
                  mb: 0.5,
                }}
              >
                {selectedProject.title}
              </Typography>

              <Typography
                sx={{
                  color: "#a1a1aa",
                  fontSize: "0.82rem",
                  lineHeight: 1.6,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {selectedProject.description}
              </Typography>
            </Box>

            {/* Main Content */}
            <DialogContent
              sx={{
                p: { xs: 2, md: 3 },
                overflow: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                flex: 1,
                minHeight: 0,
                scrollbarWidth: "thin",
              }}
            >
              {/* Overview */}
              <Box>
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    mb: 0.8,
                  }}
                >
                  Overview
                </Typography>

                <Typography
                  sx={{
                    color: "#b0b0b0",
                    fontSize: "0.8rem",
                    lineHeight: 1.7,
                  }}
                >
                  {selectedProject.overview}
                </Typography>
              </Box>

              {/* Problem and Solution */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    p: 1.5,
                    bgcolor: "#19191e",
                    borderRadius: "9px",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#ff6b50",
                      mb: 0.7,
                    }}
                  >
                    Problem
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.76rem",
                      color: "#b0b0b0",
                      lineHeight: 1.6,
                    }}
                  >
                    {selectedProject.problem}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 1.5,
                    bgcolor: "#19191e",
                    borderRadius: "9px",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#ff6b50",
                      mb: 0.7,
                    }}
                  >
                    Solution
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.76rem",
                      color: "#b0b0b0",
                      lineHeight: 1.6,
                    }}
                  >
                    {selectedProject.solution}
                  </Typography>
                </Box>
              </Box>

              {/* Key Features */}
              <Box>
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    mb: 1.2,
                  }}
                >
                  Key Features
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, minmax(0, 1fr))",
                    },
                    gap: 1,
                  }}
                >
                  {selectedProject.features?.map((feature) => (
                    <Box
                      key={feature}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1,
                        p: 1.1,
                        bgcolor: "#19191e",
                        borderRadius: "8px",
                        border: "1px solid rgba(255,255,255,0.05)",
                        minWidth: 0,
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#ff6045",
                          fontSize: "0.8rem",
                          fontWeight: 700,
                        }}
                      >
                        ✓
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: "0.78rem",
                          lineHeight: 1.5,
                          color: "#d4d4d8",
                        }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Technologies */}
              <Box>
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  Technologies
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.7,
                  }}
                >
                  {selectedProject.technologies?.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: "#222228",
                        color: "#d4d4d8",
                        height: 25,
                        fontSize: "0.7rem",
                        borderRadius: "6px",
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Role and Duration */}
              <Box
                sx={{
                  display: "flex",
                  gap: 4,
                  p: 1.5,
                  bgcolor: "#19191e",
                  borderRadius: "9px",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      color: "#ff6b50",
                      fontSize: "0.68rem",
                      mb: 0.4,
                    }}
                  >
                    ROLE
                  </Typography>

                  <Typography sx={{ fontSize: "0.8rem" }}>
                    {selectedProject.role || "Developer"}
                  </Typography>
                </Box>

                {selectedProject.duration && (
                  <Box>
                    <Typography
                      sx={{
                        color: "#ff6b50",
                        fontSize: "0.68rem",
                        mb: 0.4,
                      }}
                    >
                      DURATION
                    </Typography>

                    <Typography sx={{ fontSize: "0.8rem" }}>
                      {selectedProject.duration}
                    </Typography>
                  </Box>
                )}
              </Box>

              {/* Dynamic Project Links */}
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  mt: 1,
                  pt: 1,
                }}
              >
                {/* Live Links */}
                {selectedProject.liveLinks
                  ?.filter((link) => link.url)
                  .map((link, index) => (
                    <Button
                      key={`live-${index}`}
                      variant="contained"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        bgcolor: "#ff4d2d",
                        color: "#fff",
                        fontSize: "0.76rem",
                        textTransform: "none",
                        borderRadius: "8px",
                        px: 1.8,
                        py: 0.7,
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "#e63e20",
                          boxShadow: "none",
                        },
                      }}
                    >
                      {link.label}
                    </Button>
                  ))}

                {/* GitHub Links */}
                {selectedProject.githubLinks
                  ?.filter((link) => link.url)
                  .map((link, index) => (
                    <Button
                      key={`github-${index}`}
                      variant="outlined"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: "#e4e4e7",
                        borderColor: "#404047",
                        fontSize: "0.76rem",
                        textTransform: "none",
                        borderRadius: "8px",
                        px: 1.8,
                        py: 0.7,
                        "&:hover": {
                          borderColor: "#ff4d2d",
                          bgcolor: "rgba(255,77,45,0.06)",
                        },
                      }}
                    >
                      {link.label}
                    </Button>
                  ))}
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Projects;
