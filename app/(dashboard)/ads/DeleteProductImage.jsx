import React, { useEffect, useState } from 'react';
import Image from 'next/image'
import { BeatLoader } from "react-spinners";
import { reduceImageSize } from '@/app/shared/image';
import Message from '@/app/shared/Message';
import ModalBox from '@/components/Modal';
import axios from 'axios';


export const DeleteProductImage = ({onClickIt, deleteModal, message, imageId, imageProductUrl='', productId, callAgain, user})  =>
{  
  const [loading, setIsLoading] = useState(false)
  const [errMsgStyle, setErrMsgStyle] = useState('')
  const [errorMessage, setErrorMessage] = useState("")
   
  useEffect(() => 
  {
    setErrMsgStyle('text-danger fw-bold rounded-3 py-3 px-5')
    setErrorMessage("")
  }, []) 

  const deleteProduct = async (image) => 
  {
    setIsLoading(true)
    let ApiUrl = `${process.env.URL}/api/users/remove-image`
    try 
    {
      await axios.put(ApiUrl, { image_id: imageId, product_id: productId }, {
         headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user}`
         }
      });
       setIsLoading(false)
       setErrorMessage("")
       callAgain()
       onClickIt()
      //  console.log(response)
    } catch (error) {
         setIsLoading(false)
         setErrorMessage("Deleting product image failed")
         setTimeout(() => 
         {
           setErrorMessage("")                                
         }, 10000)
         return false 
    }  
  }

  return (
           <>
              <ModalBox
                isOpen={deleteModal}
                onClose={() => onClickIt() }
                title="''"
                size="modal-lg"
                footerContent={''}
              >
                { errorMessage && <Message msg={errorMessage} status={errMsgStyle} />  }

                <div 
                  className='col-span-12 pt-1 pb-5 overflow-y-auto xm:overflow-y-scroll justify-center item-center'
                >
                  <h1 
                    className='w-full flex justify-content-center align-items-center uppercase mb-5 font-bold mt-3 text-black fs-3'
                  >
                    {message}
                  </h1>
                  <div className='flex justify-content-center align-items-center'>
                    {
                      imageProductUrl && imageProductUrl !="" && 
                      <div 
                        className="max-w-sm rounded overflow-hidden shadow-lg m-auto"
                      >
                          <Image src={`${imageProductUrl}`} alt={`${imageProductUrl}`} width={200} height={200} className='w-full' /> 
                      </div>
                    }
                  </div>
                  <div 
                    className="flex justify-content-center align-items-center gap-5 mt-2 sm:flex flex justify-between mb-2 mx-5 mt-5"
                  >                                       
                    <button 
                      className="py-3 px-4 btn btn-danger"
                      onClick={() => onClickIt() }
                    >
                      Cancel
                    </button>
                                     
                    <button 
                      className="py-3 px-4 btn btn-primary"
                      onClick={
                        () => {
                          deleteProduct()
                        }
                      }
                    >
                      {  (loading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Delete Image" ) } 
                    </button>
                                        
                  </div>
                  </div>

              </ModalBox>                     
           </> 
    );
}


