'use client';

import { useQuery } from "@tanstack/react-query";
import SelectCategory from "./create/SelectCategory";
import { productCategories } from "@/actions/product.action";
import { ClipLoader } from "react-spinners";
import { BASE_URL } from "@/constant/Path";
import { useEffect, useState } from "react";
import { getCookieAction } from "@/actions/cookie";
import { redirect, useRouter } from "next/navigation";
import { useStore } from "@/state/store";


const retrieveCategories = async (token) => 
{
  let endPoint = `advert/categories`
  const ApiUrl = `${BASE_URL}${endPoint}`
  
  const result = await fetch(ApiUrl, {
    method: 'GET',
    headers: {      
      'Authorization': `Bearer ${token}`, 
      'Content-Type': 'application/json',
    },
  });
  
  if (!result.ok) 
  {
    //  throw new Error(`HTTP error! status: ${result.status}`);
    const res = await result.json()
    if(res.status === 401 || res.status === 500)
    {
      redirect('/login')
    }
  }
  return await response.json();
};


export default function ListingCategories({ cookie }) 
{
  const router = useRouter()
  const advertState = useStore((state) => state)

  const [category, setCategory] = useState('')
  // const [imagePosition, setImagePositionMessage] = useState("")
  // const [advertImages, setAdvertImages] = useState([])

  const { data, isLoading } = useQuery({ queryKey: [`get-product-categories`, cookie], queryFn: () => retrieveCategories(cookie)})

  return (
    <>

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
            className="flex justify-content-center align-items-center px-3" 
            style={{ minHeight: '100vh' }}
          >
            <div 
              className="bg-light fixed-top"
              style={{ height: '200px' }}
            >
            </div>
            <div 
              className="col-12 col-md-6"
              style={{ marginTop: '-300px' }}
            >
              <SelectCategory 
                placeHolder="- Select -"
                categories={data} 
                onClick={
                  (value) => {
                     setCategory(value)
                     console.log(value)
                     advertState.setCategory(value)
                  }
                }
              />

              {
                 category && category !== '-1' && <>
                  <div 
                    className="flex justify-content-center align-items-center mt-4"
                    onClick={
                      () => {
                        router.push('/add-product')
                      }
                    }
                  >
                    <button className="btn btn-info col-6 p-3 col-md-3 p-3">Next</button>
                  </div>
                </>
              }  
              {
                 category && category === '-1' && <div className="py-3">
                    <p className="text-danger fs-6 fw-bold">Kindly select a category</p>
                 </div>
              }            


            </div>
          </div>
      }
    
    </>

  );
}
