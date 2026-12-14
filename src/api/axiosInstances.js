import axios from "axios";

const instance=axios.create({
    baseURL:"https://art-gallery-backend-1-l04o.onrender.com",
    timeout:5000
})

instance.interceptors.response.use((response)=>{
    console.log("API response recieved");
    return response
    
},(error)=>{
    if(error.response){
        const status=error.response.status
        if(status==401){
            console.log("Unauthorized Access");
            
        }else if(status==404){
            console.log("API not Found");
            
        }else if(status==500){
            console.log("Something Went Wrong");
            
        }else if(error.request){
            console.log("no response from the server");
            
        }else{
            console.log("ERROR"+error.message);
            
        }
        return Promise.reject(error)
    }
   
})

export default instance