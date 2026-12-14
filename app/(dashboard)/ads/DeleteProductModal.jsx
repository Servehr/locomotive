import { useEffect, useState } from "react"
import { BeatLoader } from "react-spinners"
import Image from 'next/image'
import ModalBox from "@/components/Modal";
import Message from "@/app/shared/Message";
import delay from "delay";
import toast from "react-hot-toast";
  


export const DeleteProductModal = ({onClick, openDeleteProduct, imageProductUrl='', productId, productName, message, callAgain, user })  =>
{
   const [loading, setIsLoading] = useState(false)
    
   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [errorMessage, setErrorMessage] = useState("")
   
    useEffect(() => 
    {
      setErrMsgStyle('fs-7 text-danger fw-bold rounded-3 py-1')
    }, [])

    const removeProduct = async () => 
    {  
      setIsLoading(true)
      await delay(2000) 

      let ApiUrl = `/api/market-place/remove-product`
      const result = await fetch(`${process.env.URL}${ApiUrl}`, {
        method: 'PUT',
          headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        },
        body: JSON.stringify({ product_id: productId})
      });

      if (!result.ok) 
      {           
        const resp = await result.json()
        if(resp.status === 401 || resp.status === 500)
        {
          redirect('/login')
        }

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
        console.log(rexponse)
        toast.success(rexponse?.message);
        setIsLoading(false);
        callAgain()
      }
    }   

        

   return (

      <ModalBox
         isOpen={openDeleteProduct}
         onClose={onClick}
         title="Processing"
         size="modal-md"
         footerContent={''}
      >
         <div 
            className='d-flex flex-column w-100 justify-content-center align-items-center align-seft-start mb-2'
         >
            <div 
              className="col-md-12 mx-auto flex text-center p-3"
            >
              { errorMessage && <Message msg={errorMessage} status={errMsgStyle} customStyle={'fs-6'} />  }
            </div>

            <span className='w-full flex justify-content-center align-items-center fw-bold mt-1  fs-2 text-success'>{productName}</span>

            <span 
               className='w-full flex justify-content-center align-items-center font-bold mt-3 fs-5 text-md text-danger'
            >
               {message}
            </span>
            {
              imageProductUrl && imageProductUrl !="" && 
               <div 
                 className="max-w-sm rounded overflow-hidden shadow-lg m-auto py-2 mb-2 mt-3" style={{ height: '300px' }}
               >
                 <Image src={`${imageProductUrl}`} alt={`${imageProductUrl}}`} width={400} height={400} className='rounded-md' /> 
               </div>
            }
            
            <div 
               className="col-md-12 mx-auto flex text-center p-2"
            >
              { errorMessage && <Message msg={errorMessage} status={errMsgStyle} customStyle={'fs-6'} />  }
            </div>

            <div 
               className="flex justify-content-center align-items-center gap-5 mb-2 mx-5 border-2 p-2"
            >                                       
               <button 
                  className="py-3 px-4 btn btn-danger text-white font-semibold text-sm rounded-xl w-max"
                  onClick={() => onClick() }
               >
                  Cancel
               </button>
               <button 
                  className="py-3 px-4 btn btn-info text-black font-semibold text-sm rounded-3 border border-0 w-max"
                  onClick={() => removeProduct()}
               >
                 {       (loading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Delete Product" ) } 
               </button>
            </div>
         </div>
      </ModalBox> 
   );
}
