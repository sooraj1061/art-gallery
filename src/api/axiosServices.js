import instance from '../api/axiosInstances'

const axiosServices=async(httpMethod,url,reqBody)=>{
    try{
        const response=await instance({
            method:httpMethod,
            url,
            data:reqBody
        })
        return response

    }catch(err){
        throw err
        
    }
}

export default axiosServices