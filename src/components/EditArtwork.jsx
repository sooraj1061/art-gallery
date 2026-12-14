import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Paper  from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { TextField } from '@mui/material';
import { editArtworkAPI } from '../services/apiServices';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function EditArtwork({artwork,setArtwork}) {
      const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleArtwork=async()=>{
    const response=await editArtworkAPI(artwork.id,artwork)
    console.log(artwork);
    
  }


  return (
    <div>
      

      <Button sx={{margin:"10px"}} variant='contained' onClick={handleOpen}>EDIT ARTWORK</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
         <Paper
  elevation={0}
  sx={{
    p: 3,
    borderRadius: 3,
    border: "1px solid",
    borderColor: "divider",
    maxWidth: 600,
    mx: "auto"
  }}
>
  <Typography variant="h5" fontWeight="bold" mb={3}>
    Artist Details
  </Typography>

  <Stack spacing={2.5}>

    <TextField
      label="Artist"
      value={artwork.artist}
      onChange={(e)=>setArtwork({...artwork,artist:e.target.value})}
      fullWidth
    />

    <TextField
      label="Title"
      value={artwork.title}
      onChange={(e)=>setArtwork({...artwork,title:e.target.value})}
      fullWidth
    />

    <TextField
      label="Image URL"
        sx={{ mt: 2 }}
      value={artwork.imageurl}
      onChange={(e)=>setArtwork({...artwork,imageurl:e.target.value})}
      fullWidth
    />

    <TextField
      label="Description"
      sx={{ mt: 2 }}
      value={artwork.description}
      onChange={(e)=>setArtwork({...artwork,description:e.target.value})}
      multiline
      rows={3}
      fullWidth
    />

    <TextField
      label="Category"
      sx={{ mt: 2 }}
      value={artwork.category}
      onChange={(e)=>setArtwork({...artwork,category:e.target.value})}
      fullWidth
    />
    <Button variant='contained' onClick={handleArtwork}>Update Artwork</Button>

  </Stack>
</Paper>
        </Box>
      </Modal>
    </div>
  )
}

export default EditArtwork
