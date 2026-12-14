
import React, { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Grid,
  Avatar,
  Divider
} from "@mui/material";

import {
  Collections,
  CloudUpload,
  Save,
  RestartAlt
} from "@mui/icons-material";
import { addArtWorkAPI } from "../services/apiServices";


const ArtworkForm = ({artwork,setArtwork}) => {
  console.log(artwork);
  
 const handleAdd=async()=>{
    try{
          const response=await addArtWorkAPI(artwork)
    console.log(response);
  
    }catch(err){
      console.log(err);
      
    }


    alert("Artwork Saved Succesfully")
    
   }

   console.log(artwork);
   

  
  


  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", p: { xs: 1, sm: 2 } }}>

      {/* Heading */}
      <Box mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Add New Artwork
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Add artwork details to your digital gallery collection.
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 4 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider"
        }}
      >
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 48,
              height: 48
            }}
          >
            <Collections />
          </Avatar>

          <Box>
            <Typography variant="h6" fontWeight="bold">
              Artwork Information
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Enter the details below
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Form Fields */}
        <Grid container spacing={3}>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Artwork Title"
              name="title"
              placeholder="Enter artwork title"
              value={artwork.title}
        onChange={(e)=>setArtwork({...artwork,title:e.target.value})}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Artist Name"
              name="artist"
              placeholder="Enter artist name"
              value={artwork.artist}
              onChange={(e)=>setArtwork({...artwork,artist:e.target.value})}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Category"
              name="category"
             value={artwork.category}
              onChange={(e)=>setArtwork({...artwork,category:e.target.value})}
              
            >
              <MenuItem value="Painting">Painting</MenuItem>
              <MenuItem value="Sculpture">Sculpture</MenuItem>
              <MenuItem value="Photography">Photography</MenuItem>
              <MenuItem value="Digital Art">Digital Art</MenuItem>
              <MenuItem value='Abstract art'>Abstract Art</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Image URL"
              name="image"
              placeholder="Paste artwork image URL"
              value={artwork.imageurl}
              onChange={(e)=>setArtwork({...artwork,imageurl:e.target.value})}
              
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Artwork Description"
              name="description"
              placeholder="Write a short description about this artwork..."
              value={artwork.description}
              onChange={(e)=>setArtwork({...artwork,description:e.target.value})}
             
            />
          </Grid>

          {/* Image Preview */}
          <Grid item xs={12}>
            <Typography fontWeight="bold" mb={2}>
              Artwork Image Preview
            </Typography>

            <Box
              sx={{
                border: "2px dashed",
                borderColor: "divider",
                borderRadius: 3,
                minHeight: 220,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
                bgcolor: "action.hover"
              }}
            >
              {artwork.imageurl ? (
                <Box
                  component="img"
                  src={artwork.imageurl}
                  alt="Artwork preview"
                  onError={() => setArtwork({...artwork,imageurl:""})}
                  sx={{
                    width: "100%",
                    maxHeight: 350,
                    objectFit: "contain"
                  }}
                />
              ) : (
                <Box textAlign="center" p={3}>
                  <CloudUpload
                    sx={{ fontSize: 55, color: "text.secondary" }}
                  />

                  <Typography color="text.secondary">
                    Artwork image preview will appear here
                  </Typography>
                </Box>
              )}
            </Box>
          </Grid>

          {/* Buttons */}
          <Grid item xs={12}>
            <Divider sx={{ mb: 3 }} />

            <Box
              display="flex"
              justifyContent="flex-end"
              gap={2}
              flexWrap="wrap"
            >
           

              <Button
                variant="contained"
                startIcon={<Save />}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  px: 3
                }}
                onClick={handleAdd}
              >
                Save Artwork
              </Button>
            </Box>
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
};

export default ArtworkForm;
