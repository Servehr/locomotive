import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import ModalBox from "@/components/Modal"
import delay from "delay"
import { BeatLoader } from "react-spinners"

 

export const VerifyProductModal = ({onClick, openVerifyProduct, product, user})  =>
{
   const [isLoading, setIsLoading] = useState(false)
    
   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [errorMessage, setErrorMessage] = useState("")
   
   useEffect(() => 
   {
     setErrMsgStyle('fs-7 text-danger fw-bold rounded-3 py-1')
   }, [])

   const deActivateProduct = async () => 
   {  
     setIsLoading(true)
     await delay(2000) 

     let ApiUrl = `/api/market-place/deactivate`
     const result = await fetch(`${process.env.URL}${ApiUrl}`, {
       method: 'PUT',
         headers: {
         'Content-Type': 'application/json',
         'Authorization': `Bearer ${user}`
       },
       body: JSON.stringify({ product_id: product?.tb_id })
     });

     if (!result.ok) 
     {           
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
       toast.success(rexponse?.message, 
       {
         position: "top-center",
       });
       setIsLoading(false)
       onClick()       
     }
   } 
   
   const activateProduct = async () => 
   {  
     setIsLoading(true)
     await delay(2000) 

     let ApiUrl = `/api/market-place/activate`
     const result = await fetch(`${process.env.URL}${ApiUrl}`, {
       method: 'PUT',
         headers: {
         'Content-Type': 'application/json',
         'Authorization': `Bearer ${user}`
       },
       body: JSON.stringify({ product_id: product?.tb_id })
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
       toast.success(rexponse?.message, 
       {
         position: "top-center",
       });
       setIsLoading(false)
       onClick()       
     }
   } 
   
   return (
        <ModalBox
          isOpen={openVerifyProduct}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
          <div className="row flex justify-content-center">
            <h1 
              className='col-12 col-md-9 flex justify-content-center border border-1 border-info p-3 align-items-center mb-3 fs-5 fw-bold mt-3 text-secondary'
            >
              {product?.title} by {product?.firstname} is currently {product?.status}
            </h1>
            <div 
                  className="flex justify-content-center align-items-center gap-5 mt-2 mx-5 mt-3 mb-5 mx-auto"
                >
                  <button  
                    className="mt-2 px-4 py-2 text-white btn btn-danger rounded-4 justify-start"
                    style={{ fontSize: '12px' }}
                    onClick={() =>
                      onClick()
                    }
                  >
                    Cancel
                  </button>
                  { 
                    product?.status === 'active' &&
                    <button
                      className="mt-2 px-4 py-2 text-white btn btn-primary rounded-4 border justify-end"
                      style={{ fontSize: '12px' }}
                      onClick={
                      () => deActivateProduct()
                      }
                    >
                      { (isLoading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Unpublish" ) }   
                    </button>
                  }
                  { 
                    product?.status === 'pending' &&
                    <button
                      className="mt-2 px-4 py-2 text-white btn btn-success rounded-4 border"
                      style={{ fontSize: '12px' }}
                      onClick={
                      () =>  activateProduct() 
                      }
                    >
                      { (isLoading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Publish" ) }  
                    </button>
                  }
            </div>
          </div>
          
        </ModalBox>
    );
}
