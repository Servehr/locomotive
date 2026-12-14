import { useEffect, useState } from "react"
import { BeatLoader } from "react-spinners"
import toast from "react-hot-toast"
import ModalBox from "@/components/Modal"
import delay from "delay"



export const DeleteAdvertModal = ({onClick, openDeleteProduct, product, user})  =>
{
   const [loading, setIsLoading] = useState(false)
    
   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [errorMessage, setErrorMessage] = useState("")
   
    useEffect(() => 
    {
      setErrMsgStyle('fs-7 text-danger fw-bold rounded-3 py-1')
    }, [])

    const deleteProduct = async () => 
    {  
      setIsLoading(true)
      await delay(2000) 

      let ApiUrl = `/api/market-place/remove`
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
        toast.success(rexponse?.message);
        setIsLoading(false);
        onClick()
      }
    } 

     return (

        <ModalBox
          isOpen={openDeleteProduct}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
            <div 
               className='col-md-12 pt-1 pb-5 overflow-y-auto justify-content-center align-item-center p-3'
            >
              <div 
                className="col-md-12 mx-auto flex text-center p-3"
              >
                { errorMessage && <Message msg={errorMessage} status={errMsgStyle} customStyle={'fs-6'} />  }
              </div>              
               <h1 
                 className='w-100 flex justify-content-center border border-1 border-info p-3 align-item-center mb-3 fs-5 fw-bold mt-3 text-secondary'
               >
                 {product?.title}
               </h1>
               <div 
                  className="w-100 items-center gap-5 flex justify-content-center align-item-center mb-2 py-2 px-3"
               >                                       
                <button 
                  className="w-100 py-3 px-4 bg-danger text-white fw-bold fs-6 rounded-3"
                  onClick={() => onClick() }
                >
                  Cancel
                </button>
                                        
                <button 
                  className="w-100 py-3 px-4 bg-success text-white fw-bold fs-6 rounded-3"
                  onClick={() => deleteProduct()}
                >
                  { (loading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Delete Product" ) } 
                </button>
                             
               </div>
            </div>
            
            <div 
              className="col-md-12 mx-auto flex text-center p-3"
            >
              { errorMessage && <Message msg={errorMessage} status={errMsgStyle} customStyle={'fs-6'} />  }
            </div>            
        </ModalBox> 
    );
}
