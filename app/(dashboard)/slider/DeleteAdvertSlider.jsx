import Message from "@/app/shared/Message"
import ModalBox from "@/components/Modal"
import delay from "delay"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { BeatLoader } from "react-spinners"


export const DeleteAdvertSlider = ({onClick, toogleImageSlider, data, user})  =>
{    
    const [loading, setLoading] = useState(false)

    const [errMsgStyle, setErrMsgStyle] = useState('')
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => 
    {
      setErrMsgStyle('fs-7 text-danger fw-bold rounded-3 py-1')
    }, [])

    const RemoveSlide = async () => 
    {  
      setLoading(true)
      await delay(3000) 

      let ApiUrl = `/api/market-place/delete-slide`
      const result = await fetch(`${process.env.URL}${ApiUrl}`, {
        method: 'PUT',
          headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        },
        body: JSON.stringify({ id: Number(data?.id) })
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
          console.log(resp)
          console.log(resp?.status)
          console.log(resp?.message)
          toast.error(resp?.message)
          setErrorMessage(resp?.message)
        }
        setLoading(false)
        return false
      }        
      if(result?.status === 200)
      {
        const rexponse = await result.json()
        console.log(rexponse)
        toast.success(rexponse?.message);
        setLoading(false);
        onClick()
      }
    }
   

    return (
        <ModalBox
          isOpen={toogleImageSlider}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
            <div 
              className="col-md-12 mx-auto flex text-center p-3"
            >
              { errorMessage && <Message msg={errorMessage} status={errMsgStyle} customStyle={'fs-6'} />  }
            </div>
            <div 
              className='w-100 flex justify-content-center border border-1 border-info p-3 bg-info align-item-center mb-3 fs-5 fw-bold text-black'
            >
              {data?.name}
            </div>                         
            <div 
               className='col-md-12 pt-1 pb-5 flex overflow-y-auto justify-content-center align-item-center'
            >
                <img src={data?.image_url} style={{ width: '500px', height: '300px' }}  /> 
            </div>
            <div 
              className="col-md-12 mx-auto flex text-center p-3"
            >
              { errorMessage && <Message msg={errorMessage} status={errMsgStyle} customStyle={'fs-6'} />  }
            </div>
            <div 
              className="items-center gap-5 flex justify-content-center mb-2 mx-0 pb-5"
            >               
              <div 
                className="flex gap-5"
              >                                                  
                <button 
                  className="p-3 btn btn-info -mt-n5 text-black fs-6 rounded-2 w-100"
                  onClick={() => onClick() }
                >
                  Cancel
                </button> 
                <button 
                  className="p-3 btn btn-danger -mt-n5 text-white fs-6 rounded-3 w-100"
                  onClick={() => RemoveSlide() }
                >
                  {       (loading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Delete" ) } 
                </button>  
              </div>                                    
            </div>
        </ModalBox> 
    );
}
