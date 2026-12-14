
import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { ArrowForward, Palette } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "85vh",
        borderRadius: 4,
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
        backgroundImage: `
          linear-gradient(90deg, rgba(15,10,25,0.9), rgba(15,10,25,0.25)),
          url(https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1600)
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white"
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 650, py: 8 }}>

          <Palette sx={{ fontSize: 55, mb: 3, color: "#c4b5fd" }} />

          <Typography
            variant="h2"
            fontWeight="bold"
            sx={{
              fontSize: { xs: 42, sm: 55, md: 70 },
              lineHeight: 1.15
            }}
          >
            Welcome to
            <Box component="span" sx={{ color: "#c4b5fd" }}>
              {" "}ArtVault
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 19 },
              color: "#eeeeee",
              mt: 3,
              mb: 4,
              lineHeight: 1.8
            }}
          >
            Where creativity meets imagination.
            Discover beautiful artworks, explore artistic
            expressions and experience the world of art
            in one place.
          </Typography>

          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            onClick={() => navigate("/addartwork")}
            sx={{
              px: 5,
              py: 1.8,
              borderRadius: 2,
              bgcolor: "#a78bfa",
              color: "#171126",
              fontSize: 16,
              fontWeight: "bold",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#c4b5fd",
                transform: "translateY(-3px)"
              },
              transition: "0.3s"
            }}
          >
            Get Started
          </Button>

        </Box>
      </Container>
    </Box>
  );
};

export default Dashboard;
