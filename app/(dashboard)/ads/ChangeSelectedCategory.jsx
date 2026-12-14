import { useEffect, useState } from "react"
import { BeatLoader, ClipLoader } from "react-spinners"
import Image from 'next/image'
import ModalBox from "@/components/Modal";
import Message from "@/app/shared/Message";
import { useQuery } from "@tanstack/react-query";
import UpdateCategory from "./UpdateCategory";
import { useStore } from "@/state/store";
import { BASE_URL } from "@/constant/Path";
import delay from "delay";
import toast from "react-hot-toast";
  


const retrieveCategory = async (user) => 
{
  let endPoint = `advert/categories`
  const ApiUrl = `${BASE_URL}${endPoint}`
  const response = await fetch(ApiUrl, {
    method: 'GET',
    headers: {      
      'Authorization': `Bearer ${user}`, 
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};



export const ChangeSelectedCategory = ({onClick, changeCategory, categ, productId, categName, user })  =>
{
   const advertState = useStore((state) => state)
   const [categoryId, setCategoryId] = useState(categ)
   const [categoryName, setCategoryName] = useState(categName)
   const [loading, setIsLoading] = useState(false)
    
   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [errorMessage, setErrorMessage] = useState("")

   const { data, isLoading } = useQuery({ queryKey: [`get-product-category-to-edit`, user], queryFn: () => retrieveCategory(user)})
   
   if(!isLoading)
   {
      console.log(data)
   }

   useEffect(() => 
   {

   }, [categoryName, categoryId])
   
   useEffect(() => 
   {
     setErrMsgStyle('text-md text-white font-bold bg-red-600 rounded-lg py-3 px-5')
     setErrorMessage("")
   }, []) 

   const makeCategoryUpdate = async () => 
   {
      setIsLoading(true)
      await delay(3000)
      let endPoint = `/api/advert/change-category`
      const result = await fetch(`${process.env.URL}${endPoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        },
        body: JSON.stringify({ category_id: Number(categoryId), product_id: Number(productId) })
      });

      if (!result.ok) 
      {       
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }
           
        const resp = await result.json()
        if(resp?.status === 400)
        {
          toast.error(resp?.message)
          setErrorMessage(resp?.message)
        }
        setIsLoading(false)
        return false
      }        
      if(result?.status === 200)
      {
        const rexponse = await result.json()
        toast.success(rexponse?.message);
        setIsLoading(false);
        onClick()
      }
   }        

   return (

      <ModalBox
         isOpen={changeCategory}
         onClose={onClick}
         title="''"
         size="modal-md"
         footerContent={''}
      >
         {
           isLoading &&
            <div 
            className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
            style={{ height: '500px' }}
            >
            <ClipLoader color="#36d7b7" size={50} loading={true} /> 
            </div>
         }

         { 
           !isLoading && data &&            
            <div 
               className="d-flex flex-column w-100 justify-content-center align-items-center align-seft-start px-3"
            >
               <div 
                  className="w-100 flex justify-content-center align-items-center mt-4"
               > 
                 <span 
                   className="fs-5 fw-bold text-primary"
                 > 
                   Your current selection is: <a className="text-black">{categoryId !== '-1' ? categoryName : 'No option selected'}</a> 
                 </span>
               </div>
               <div 
                  className="col-12 col-md-6"
                  style={{ marginTop: '1px', paddingBottom: '80px' }}
               >
                  
                  <UpdateCategory 
                     placeHolder="- Select -"
                     categories={data} 
                     onClick={
                        (catName, catId) => 
                        {
                          setCategoryId(catId)
                          setCategoryName(catName)
                          advertState.setCategory(catName)
                        }
                     }
                     choice={categoryName}
                     categoryId={categoryId}
                  />

               <div 
                 className="flex justify-content-center align-items-center btn btn-info col-12 p-3 p-3 mt-4"
                 onClick={
                 () => {
                    makeCategoryUpdate()
                 }
                }
               >
                 { loading ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Update" ) } 
               </div>          


               </div>
            </div>
         }         
      </ModalBox> 
   );
}
