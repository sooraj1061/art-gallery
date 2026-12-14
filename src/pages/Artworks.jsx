
import React, { useEffect } from "react";
import html2canvas from  "html2canvas"
import { jsPDF } from "jspdf";

import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Chip,
  Stack,
  TextField,
  InputAdornment,
  MenuItem,
  Pagination,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Divider,
} from "@mui/material";

import {
  Search,
  Visibility,
  Collections,
  FilterList,
  Palette,
} from "@mui/icons-material";
import { useParams } from "react-router-dom";
import { downloadArtAPI, uploadCloudinary, viewArtWorkAPI } from "../services/apiServices";
import { useState } from "react";
import EditArtwork from "../components/EditArtwork";



const Artworks = () => {
  const {id}=useParams()
const[artwork,setArtwork]=useState({})


const handleDownload=async()=>{
  console.log(document.getElementById('result'))
  let canvas= await html2canvas(document.getElementById('result'),{scale:3,useCORS: true,})
  console.log(canvas);
 
  const imageUrl= canvas.toDataURL('image/png')
  console.log(imageUrl);


  const pdf = new jsPDF('p', 'mm', 'a4');

const pdfWidth = pdf.internal.pageSize.getWidth();
const pdfHeight = pdf.internal.pageSize.getHeight();

const imgWidth = pdfWidth;
const imgHeight = (canvas.height * imgWidth) / canvas.width;

if (imgHeight <= pdfHeight) {
  pdf.addImage(imageUrl, 'PNG', 0, 0, imgWidth, imgHeight);
} else {
  const ratio = pdfHeight / imgHeight;

  pdf.addImage(
    imageUrl,
    'PNG',
    0,
    0,
    imgWidth * ratio,
    imgHeight * ratio
  );
}

pdf.save('artwork.pdf');

  const timeZone= new Date()
  console.log(timeZone);
  const formattedDate=`${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`
  console.log(formattedDate);

  const cloudinaryResponse=await uploadCloudinary(imageUrl)
  console.log(`cloudinary Response:${cloudinaryResponse}`);
  

 const response=await downloadArtAPI({...artwork,imageurl:cloudinaryResponse,formatedDate:formattedDate,artworkId:artwork.id})
 console.log(response);
 
  

  
  
  

}

const viewArt=async()=>{
  try{
    const response=await viewArtWorkAPI(id)
    console.log(response);
    setArtwork(response.data)
  }catch(err){
    console.log(err);
    
  }
}
console.log(artwork);


useEffect(()=>{
viewArt()
},[])



  return (
    <Box sx={{ p: 3, bgcolor: "#f8f9fc", minHeight: "100vh" }}>

      {/* Page Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Artwork Gallery
          </Typography>

          
        </Box>

        <Chip
          icon={<Collections />}
          label="Artwork Collection"
          color="primary"
          variant="outlined"
        />
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
   
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Visibility color="success" sx={{ fontSize: 35 }} />

            <Typography variant="h5" fontWeight="bold" mt={1}>
              {artwork.artist}'s Artwork
            </Typography>

           
          </Paper>
        </Grid>
      </Grid>

      {/* Search and Filter */}
   

      {/* Category Chips */}
      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        sx={{ mb: 4 }}
      >
  
        
      </Stack>

      {/* Gallery Heading */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">
          Explore Artworks
        </Typography>

        <Typography color="text.secondary">
          Browse the collection and discover creative masterpieces.
        </Typography>
      </Box>

      {/* Artwork Cards */}
      <Grid container spacing={3}>

        {/* Artwork Card 1 */}
        <Grid item xs={12} sm={6} md={4}>
          <Card id="result" sx={{ borderRadius: 3, height: "100%" }}>
            <CardMedia
              component="img"
              height="300"
              crossOrigin="anonymous"
              image={artwork.imageurl}
              alt="Abstract painting"
            />

            <CardContent>
              <Chip label={artwork.category} color="primary" size="small" />

              <Typography variant="h6" fontWeight="bold" mt={2}>
               Title:{artwork.title}
              </Typography>

              <Typography color="text.secondary" variant="body2">
                Artist:{artwork.artist}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="body2" color="text.secondary">
                {artwork.description}
              </Typography>
            </CardContent>

            <CardActions sx={{ px: 2, pb: 2 }}>
           
            </CardActions>
            
          </Card>
           <Stack direction="" >
             <EditArtwork artwork={artwork} setArtwork={setArtwork} />
        <Button onClick={handleDownload} sx={{height:'35px',marginTop:"10px"}} variant="contained" > DOWNLOAD ARTWORK</Button>
           </Stack>
        </Grid>

     
      </Grid>

      {/* Pagination */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 5,
          pb: 3,
        }}
      >
        <Pagination count={1} color="primary" />
      </Box>

    </Box>
  );
};



export default Artworks;
