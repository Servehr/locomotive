import React, { useEffect, useState } from 'react';
// import './css/dragAndDrop.css'
import Image from 'next/image'
import { BeatLoader } from "react-spinners";
import ModalBox from '@/components/Modal';
import { reduceImageSize } from '@/app/shared/image';
import Message from '@/app/shared/Message';
import axios from 'axios';


export const AddProductImage = ({ onClick, imageModal, productId, user })  =>
{  
   const [imgUrl, setUrl] = useState("")
   const [loading, setIsLoading] = useState(false)
   const [rawImage, setRawImage] = useState("")
    
   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [errorMessage, setErrorMessage] = useState("")
   
   useEffect(() => 
   {
     setErrMsgStyle('text-danger fw-bold rounded-3 py-3 px-5')
   }, []) 
        
   useEffect(() => 
   {

   }, [imgUrl])
        
   useEffect(() => 
   {

   }, [productId])

   useEffect(() => 
   {

   }, [rawImage])

   const uploadImage = async () =>
   {
      setIsLoading(true)
      let ApiUrl = `${process.env.URL}/api/users/add-product-image`  

      const response = await fetch(ApiUrl, {
        method: 'POST',
        headers: {
         'Content-Type': 'application/json',
         'Authorization': `Bearer ${user}`
        },
        body: JSON.stringify({ product_id: productId, picture: rawImage }),
      });

      if(!response.ok) 
      {
        //  throw new Error(`HTTP error! status: ${response.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }
      }

      if(response?.status === 200)
      {
         onClick()
      } else {
         setCheck(false)
         setErrorMessage(response?.data?.message)
         setTimeout(() => 
         {
           setIsLoading(false)
           setErrorMessage("Upload product image failed")
           return false                               
         }, 10000)
         return false
      }
   }

   const imageUrlToDisplay = (file) => 
   {
      const img = file[0]
      const displayedImage = URL.createObjectURL(img)
      setUrl(displayedImage)

      const image = Array.from(file)        
      Promise.all(
       image.map((file) => 
       {
         return new Promise((resolve, reject) => 
         {
           const reader = new FileReader();
           reader.readAsDataURL(file);
           reader.onload = async () => 
           {                        
             let sizeToCalculate = reader.result
             let x = await reduceImageSize(sizeToCalculate)
             resolve(x)
           }
           reader.onerror = (error) => reject(error);
         });
       })
    ).then((results) => {
        let x = results[0]
        setRawImage(x)
     });
   }

    const closeIt = () => 
    {
       setUrl("")
       return onClick()                
    }

    return (
           <>
              <ModalBox
                isOpen={imageModal}
                onClose={onClick}
                title="Processing"
                size="modal-lg"
                footerContent={''}
              >
                { errorMessage && <Message msg={errorMessage} status={errMsgStyle} />  }

                <div 
                   className="d-flex flex-column justify-content-center align-items-center bg-info py-5 border border-2 border-secondary"
                >
                   <div 
                     className="bg-white shadow-md h-[400px]"
                   >
                      { imgUrl && <Image src={imgUrl} alt={imgUrl} width={200} height={200} className='object-cover' /> }
                   </div>

                                        
                   <div 
                      className="drag-area p-3 items-center text-center mx-auto"
                   >
                     <span 
                        className="flex-column justify-content-center align-items-center text-xs text-white" role="button"
                     >
                       <b className="px-10 py-5">Browse</b>
                       <input 
                         type="file" id="product" name="product" 
                         className="file" 
                         onChange={
                           (e) => {
                              imageUrlToDisplay(e.target.files)
                           }
                         } 
                       />
                     </span>
                   </div>

                  <div 
                    className="flex justify-content-center align-items-center mt-2 mb-2 mx-5 mt-1 gap-5"
                  >                                        
                    <button 
                      className="py-3 px-4 bg-primary text-white font-semibold text-sm rounded-3 border border-0 w-max"
                      onClick={closeIt}
                    >
                       Cancel
                    </button>
                                        
                    {
                      imgUrl && <button 
                        className="py-3 px-4 bg-success text-white font-semibold text-sm rounded-xl rounded-3 border border-0"
                        onClick={uploadImage}
                      >
                        {   (loading === true) ? ( <BeatLoader size={9} color="#fff" />) : ( "Upload Image" )  }
                      </button>
                    }
                  </div>

                </div>                

              </ModalBox>                     
           </> 
    );
}


