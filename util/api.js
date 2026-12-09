import axios from 'axios';
import Cookies from 'js-cookie';
import { getCookieAction } from './cookie';



const api = axios.create(
  {
    baseURL: process.env.URL,
    // timeout: 10000, // 10 seconds
     headers: {    
           'Content-Type': 'application/json',      
           'Authorization': `Bearer ${Cookies.get('user-in-use')}`     
     }
  }
);

api.interceptors.request.use(
  (config) => {
     const inQuest = localStorage.getItem('in-quest')
     let token;
     if(inQuest)
     {
        token = `Bearer ${inQuest}` 
        console.log("Token")
     } else {
        console.log("Cookies")
        token = `Bearer ${Cookies.get('user-in-use')}`   
     }
     
     console.log(token)
     if(token)
     {
        config.headers.Authorization = token
        config.headers['contentType'] = 'application/json'
     }
     return config
  },
  (error) => {
     return Promise.reject(error)
  }
)

api.interceptors.response.use(
   (response) => 
   {
      console.log(response)
     return response
   },
   (error) => 
   {console.log(error)
      console.log("E don happen")

      console.log(error?.response?.status)
      console.log(error?.status)
      
      if(error?.response?.status === 401  || error?.status === 403)
      {
         localStorage.clear()
         // window.location.href = '/login'
      }

      if(error?.response?.status === 403  || error?.status === 403)
      {
         localStorage.clear()
         // window.location.href = '/login'
      }

      // if(error?.response?.status === 404)
      // {
      //    // redirect to a custom not found error page  
      //    window.location.href = 'kfieirienreirnier'       
      // }

      // if(error?.response?.status === 500)
      // {
      //    // redirect to a custom server error page
      //    console.log(error?.data)
      //    console.log(error?.data?.data)
      // }
   }
)

export default api;