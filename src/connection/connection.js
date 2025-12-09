import axios from "axios";

const base_url = String(import.meta.env.VITE_BASE_URL)
//VITE_BASE_URL = http://localhost:3000/api/v1

const apiClient1 = axios.create(
    {
        baseURL:base_url,
        // headers:
        // {
        //     "Content-Type":"application/json"
        // },
         withCredentials: true
    }
)


const apiClient2 = axios.create(
    {
        baseURL:base_url,
        // headers:
        // {
        //     "Content-Type":"multipart/form-data"
        // }
         withCredentials: true
    }
) 


const handleApiResponse = (apicall)=>
{
    return new Promise((resolve,reject)=>
    {
        apicall
        .then( (res) => resolve(res.data) )
        .catch( (error)=> {
            const errorMessage = error?.response?.data?.message;
            if (errorMessage) reject(errorMessage)
            else reject("unknown error")
        } )
    })
}


export const login = (credentials)=> handleApiResponse(
    apiClient1.
    post(`${base_url}/users/login`,
        credentials,
        {withCredentials:true}
    )
)

export const logout = ()=> handleApiResponse(
    apiClient1.get(`${base_url}/users/logout`,{},{withCredentials:true})
)

export const register =  (credentials) => handleApiResponse(
    apiClient2.post(`${base_url}/users/register`,credentials,{withCredentials:true})
)

export const refreshToken  = ()=> handleApiResponse(
    apiClient1.post(`${base_url}/users/refresh-token`,{},{withCredentials:true})
)

export const me = ()=> handleApiResponse(
    apiClient1.get(`${base_url}/users/me` )
)


export const getAllRegisteredUsers = (credentials)=> handleApiResponse(
    apiClient1.get(`${base_url}/messages/getAllUsers`,credentials,{withCredentials:true})
)   

export const getAllMsgsOf2Users = (userId)=> handleApiResponse(
    apiClient1.get(`${base_url}/messages/get-messages/${userId}`,{withCredentials:true})
)

export const sendMessageTo = (userId,Content) => handleApiResponse(
    apiClient2.post(`${base_url}/messages/send-message/${userId}`,{Content},{withCredentials:true})
)

export const editMessageOf = (msgId) => handleApiResponse(
    apiClient1.post(`${base_url}/messages/edit-message/${msgId}`,{withCredentials:true})
)

export const deleteMessageOf = (msgId) => handleApiResponse(
    apiClient1.get(`${base_url}/messages/delete-message/${msgId}`,{withCredentials:true})
)



