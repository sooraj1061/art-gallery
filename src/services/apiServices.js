import axios from 'axios'
import axiosServices from '../api/axiosServices'

export const addArtWorkAPI=async(reqBody)=>{
    return await axiosServices("POST",'/artworks',reqBody)
}


export const viewArtWorkAPI=async(id)=>{
    return await axiosServices("GET",`artworks/${id}`,{})
}

export const viewArtistAPI=async()=>{
    return await axiosServices("GET",'/artworks',{})
}
export const deleteArtAPI=async(id)=>{
    return await axiosServices("DELETE",`/artworks/${id}`,{})
}

export const editArtworkAPI=async(id,reqBody)=>{
    return await axiosServices('PUT',`/artworks/${id}`,reqBody)
}

export const downloadArtAPI=async(reqBody)=>{
    return await axiosServices("POST",'/downloads',reqBody)
}
export const viewdownloadAPI=async()=>{
    return await axiosServices("GET",'/downloads',{})
}
export const deleteArtworkAPI=async(id)=>{
    return await axiosServices("DELETE",`/downloads/${id}`,{})
}

export const uploadCloudinary=async(imageData)=>{
const formData=new FormData()
formData.append("file",imageData)
formData.append(
    "upload_preset",
    "art-gallery"
)
const response=await fetch('https://api.cloudinary.com/v1_1/kleggurc/image/upload',{
    method:'POST',
    body:formData
})
let data=await response.json()
console.log(data.url);
return data.url


}



export const addEventAPI = async (reqBody) => {
    return await axiosServices("POST", "/events", reqBody);
};

export const viewEventsAPI = async () => {
    return await axiosServices("GET", "/events", {});
};

export const viewEventAPI = async (id) => {
    return await axiosServices("GET", `/events/${id}`, {});
};

export const editEventAPI = async (id, reqBody) => {
    return await axiosServices("PUT", `/events/${id}`, reqBody);
};

export const deleteEventAPI = async (id) => {
    return await axiosServices("DELETE", `/events/${id}`, {});
};