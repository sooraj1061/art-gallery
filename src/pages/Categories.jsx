import React, { useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Chip,
  Divider
} from "@mui/material";

import { Delete } from "@mui/icons-material";
import { deleteArtworkAPI, viewdownloadAPI } from "../services/apiServices";
import { useState } from "react";



function Categories() {
  const [artworks,setArtworks]=useState([])
  const viewArtWork=async()=>{
  try{
    const response=await viewdownloadAPI()
    console.log(response);
    setArtworks(response.data)


  }catch(err){
    console.log(err);
    
  }
}


useEffect(()=>{
  viewArtWork()
},[])

const deleteArtwork=async(id)=>{
  try{
    const response=await deleteArtworkAPI(id)
    console.log(response);
      viewArtWork()

  }catch(err){
    console.log(err);
  
  }
}


  return (
    <Box sx={{ p: 3 }}>
      {artworks.length>0?
      artworks.map(item=>(
        <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>

        <Typography variant="h5" fontWeight="bold" mb={2}>
          Artwork Details
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>

          {/* Artwork Image */}
          <Grid item xs={12} md={5}>
            <Box
              component="img"
              src={item.imageurl}
              alt="Forest Artwork"
              sx={{
                width: "100%",
                height: 300,
                objectFit: "cover",
                borderRadius: 2
              }}
            />
          </Grid>

          {/* Artwork Information */}
          <Grid item xs={12} md={7}>
         <Typography>Date:{item.formatedDate}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Delete Button */}
        <Box display="flex" justifyContent="flex-end">
          <Button
          onClick={()=>deleteArtwork(item.id)}
            variant="contained"
            color="error"
            startIcon={<Delete />}
          >
            Delete Artwork
          </Button>
        </Box>

      </Paper>
      ))
      
      :""}
    </Box>
  );
}

export default Categories;