
import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Paper,
  Grid,
  Avatar,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Stack,
  Card,
  CardContent,
  CardActions
} from "@mui/material";
import { Link } from "react-router-dom";

import { useMemo } from "react";
import {
  Search,
  Add,
  Person,
  Collections,
  Email,
  LocationOn
} from "@mui/icons-material";
import { deleteArtAPI, viewArtistAPI } from "../services/apiServices";


const Artists = () => {
const [search,setSearch]=useState('')
 const [artist,setArtist]=useState([])
 const [dummyArtist,setDummyArtist]=useState([])
 
 const searchOutput=useMemo(()=>{
setArtist(dummyArtist.filter(item=>item.artist.includes(search)))
 },[search])

 const viewArtist=async()=>{
  try{
    const response=await viewArtistAPI()
    console.log(response);
    setArtist(response.data)
    setDummyArtist(response.data)
    

  }catch(err){
    console.log(err);
    
  }
 }
const handleDelete=async(id)=>{
  try{
    const response=await deleteArtAPI(id)
    console.log(response);
    viewArtist()

  }catch(err){
    console.log(err);
    
  }
}

 useEffect(()=>{
  viewArtist()
 },[])

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>

      

      

      {/* Search Bar */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          mb: 4
        }}
      >
        <TextField
          type="text"
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="Search artists by name or profession..."
         
            
          
        />
      </Paper>

 

      {/* Artist Cards */}
      <Grid container md={4} spacing={3}>
       
          
          {  artist.length>0?
          artist.map(item=>(
            <Grid item xs={12} sm={6} md={4}>
            <Card
              elevation={0}
              sx={{
                height: 400,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                textAlign: "center",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 5
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>

                <Avatar
                  
                  sx={{
                    width: 100,
                    height: 100,
                    mx: "auto",
                    mb: 2,
                    border: "4px solid",
                    borderColor: "primary.light"
                  }}
                />

               
                 <Typography></Typography>

               

                <Stack
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  spacing={1}
                  mb={1}
                >
              

                  <Typography variant="body2" color="text.secondary">
                    
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  spacing={1}
                  mb={1}
                >
                

                  <Typography variant="body2" color="text.secondary">
                  
                  </Typography>
                </Stack>

                <Paper
                  elevation={0}
                  sx={{
                    mt: 2,
                    p: 1.5,
                    bgcolor: "action.hover",
                    borderRadius: 2
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Artwork:{item.title}
                  </Typography>

                  <Typography variant="h5" fontWeight="bold" color="primary">
                  Artist:{item.artist}
                  </Typography>
                </Paper>

              </CardContent>

              <CardActions sx={{ justifyContent: "center", pb: 2 }}>
              

               <Link to={`/artworks/${item.id}`}>
                <Button 
                  variant="contained"
                  size="small"
                  sx={{ borderRadius: 2, textTransform: "none" }}
                >
                  View Artwork
                </Button></Link>
                 <Button 
                 onClick={()=>handleDelete(item.id)}
                  variant="contained"
                  size="small"
                  sx={{ borderRadius: 2, textTransform: "none" }}
                >
                  Delete Artwork
                </Button>
              </CardActions>

            </Card>
            </Grid>
          )) :""}
          
       
      </Grid>

    </Box>





  );
};




export default Artists;
