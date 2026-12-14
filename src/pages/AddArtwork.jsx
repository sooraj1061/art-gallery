
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Paper,
  Avatar,
  Stack
} from "@mui/material";

import {
  Collections,
  Home,
  AddCircle
} from "@mui/icons-material";

import ArtworkForm from "../components/ArtworkForm";
import { useState } from "react";


const AddArtwork = () => {
  const [artwork,setArtwork]=useState({title:"",artist:"",category:"",imageurl:"",description:""})
   console.log(artwork);

   
  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>

      {/* Breadcrumb Navigation */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          underline="hover"
          color="inherit"
          href="/"
          sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
        >
          <Home fontSize="small" />
          Dashboard
        </Link>

        <Typography color="primary">
          Add Artwork
        </Typography>
      </Breadcrumbs>

      {/* Page Header */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          mb: 3,
          borderRadius: 4,
          background: "linear-gradient(135deg, #7952b3, #a78bda)",
          color: "white"
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              width: 55,
              height: 55
            }}
          >
            <AddCircle fontSize="large" />
          </Avatar>

          <Box>
            <Typography variant="h4" fontWeight="bold">
              Add New Artwork
            </Typography>

            <Typography sx={{ opacity: 0.85, mt: 0.5 }}>
              Expand your gallery with beautiful new creations.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Artwork Form */}
      <ArtworkForm artwork={artwork} setArtwork={setArtwork}  />

    </Box>
  );
};

export default AddArtwork;
