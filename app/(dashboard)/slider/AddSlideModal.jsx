import Message from "@/app/shared/Message"
import SingleImageUpload from "@/app/shared/SingleImageUpload"
import ModalBox from "@/components/Modal"
import delay from "delay"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { BeatLoader } from "react-spinners"



export const AddSlideModal = ({onClick, openAddSlide, user})  =>
{
   const [loading, setLoading] = useState(false)

   const NAME_MESSAGE = 'Enter Name'
   const SLIDE_MESSAGE = 'Enter Slide'
   const STATUS_MESSAGE = 'Enter Status'
   const PICTURE_MESSAGE = 'Enter Picture'
     
   const [url, setUrl] = useState("");
   const [pictureMessage, setPictureMessage] = useState('')

   const [name, setName] = useState('')
   const [nameMessage, setNameMessage] = useState('')

   const [slide, setSlide] = useState(-1)
   const [slideMessage, setSlideMessage] = useState('')

   const [status, setStatus] = useState('')
   const [statusMessage, setStatusMessage] = useState('')

   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [errorMessage, setErrorMessage] = useState("")

   useEffect(() => 
   {
      setErrMsgStyle('fs-7 text-danger fw-bold rounded-3 py-1')
   }, []) 

   useEffect(() => 
   {
       
   }, [name, slide, status]) 

   const addSlide = async () => 
   {  
     setLoading(true)
     await delay(3000)      
     if(allField() === true)
     {
        let ApiUrl = `/api/market-place/create-slide`
        const result = await fetch(`${process.env.URL}${ApiUrl}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user}`
          },
          body: JSON.stringify({ name: name, slide: slide, status: status, image: url }),
        });
        if(!result.ok) 
        {
          throw new Error(`HTTP error! status: ${result.status}`);
        }

        if (!result.ok) 
        {           
          if(result?.status === 403)
          {
            const slideResponse = await result.json()
            toast.error(slideResponse?.message)
          }
          setLoading(false)
          return false
        }        
        if(result?.status === 200)
        {
          const slideResponse = await result.json()
          console.log(slideResponse)
          toast.success(slideResponse?.message);
          setLoading(false);
          onClick()
        }
     } else {
      
     } 
   }

   const allField = () => 
   {
     let valid = true
     if(name === "" || name === undefined || name === ""){ setNameMessage(NAME_MESSAGE); valid = false; }
     if(slide === -1){ setSlideMessage(SLIDE_MESSAGE); valid = false; }
     if(status === "" || status === undefined || status === ""){ setStatusMessage(STATUS_MESSAGE); valid = false; }  
     if(!url){ setPictureMessage(PICTURE_MESSAGE); setUrl('x'); valid = false; }  
     return valid      
   }

   return (
        <ModalBox
          isOpen={openAddSlide}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
            { errorMessage && <Message msg={errorMessage} status={errMsgStyle} />  }
            <div 
              className='container pt-3 px-4 pb-1'
            >
              <h4 className='w-100 flex justify-left mb-1 align-items-left uppercase font-bold mt-3 text-red-600'>Add Slide</h4>                               
              {
                // imageProductUrl && imageProductUrl !="" && <div className="max-w-sm rounded overflow-hidden shadow-lg m-auto">
                //         <img className="w-full" src={`${USAGE_PATH.PRODUCT_FACE}${imageProductUrl}`} alt="Sunset in the mountains" />
                // </div>
              }
              <div 
                className='col-span-12 pt-1 pb-5 justify-center item-center'
              >    
                <div 
                  className="mb-1 w-md-100 d-flex md:flex gap-5 mt-2"
                >
                   <div 
                     className="w-100 rounded-3"
                   >
                     <input  
                       className="w-100 border rounded-4 p-3 bg-opacity-75 border border-primary focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-secondary leading-8 transition-colors duration-200 ease-in-out" 
                       type="text" name="name" id="name" placeholder="Enter Name" 
                       onChange={(e) => 
                       {
                         let value = e.target.value
                         setName(value)
                         setNameMessage("")
                       }}
                       onBlur={(e) => 
                       {
                         let value = e.target.value
                         if(value === "" || value === undefined || value === null)
                         {
                           setNameMessage(NAME_MESSAGE)
                         }
                       }}
                     />
                     { nameMessage && <Message msg={NAME_MESSAGE} status={errMsgStyle} /> }
                    </div>
                </div> 
              
                <div 
                  className="w-md-100 d-flex flex-md gap-5 mt-4"
                >
                  <div 
                    className="w-100 w-md-50 rounded-3 mb-2 mb-md-0"
                  >
                    <p style={{ fontSize: '12px' }}>This determines the order in which they appear on the slide</p>
                    <input  
                      className="w-100 border rounded-4 p-3 bg-opacity-75 border border-primary focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 leading-8 transition-colors duration-200 ease-in-out" 
                      type="number" name="slide" id="slide" placeholder="Enter slide" 
                      onChange={(e) => 
                      {
                        let value = Number(e.target.value)
                        setSlide(value)
                        setSlideMessage("")
                      }}
                      onBlur={(e) => 
                      {
                        let value = e.target.value
                        if(value === "")
                        {
                          setSlide(-1)
                          setSlideMessage(SLIDE_MESSAGE)
                        }
                      }}
                    />
                    { slideMessage && <Message msg={SLIDE_MESSAGE} status={errMsgStyle} /> }
                </div>
                
                <div 
                  className="w-100 w-md-50 px-2 relative"
                >
                  <p style={{ fontSize: '12px' }}>Active state will immediately make the slider visible in the slider list</p>
                  <select        
                    className="block appearance-none w-100 text-secondary py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    onChange={(e) => 
                    {
                      let value = e.target.value
                      if(value.length === 0 || value === "" || value === undefined || value === null)
                      {
                        setStatus("")
                        setStatusMessage(STATUS_MESSAGE)
                      } else {
                         setStatus(value)
                         setStatusMessage("")                                                        
                      }
                    }}
                    onBlur={(e) => 
                    {
                      let value = e.target.value
                      if(value.length === 0 || value === "" || value === undefined || value === null)
                      {
                        setStatus("")
                        setStatusMessage(STATUS_MESSAGE)
                      } else {
                         setStatus(value)
                         setStatusMessage("")                                                        
                      }
                    }}
                  >
                    <option value=''> - Select Status -  </option>
                    <option value={'active'}> Active  </option>
                    <option value={'inactive'}> Inactive  </option>
                  </select>
                  { statusMessage && <Message msg={STATUS_MESSAGE} status={errMsgStyle} /> }
                  <div 
                    className="pointer-events-none mr-3 absolute inset-y-0 right-0 flex align-items-center px-2 text-secondary -mt-5"
                  >
                    <svg 
                      className="fill-current h-4 w-4" 
                      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div> 
            </div>

            <div 
              className="flex justify-content-center p-3 col-md-12 -mt-n5"
            >
              <SingleImageUpload 
                width={0} 
                space={""} 
                ICloudColour={""} 
                onClick={
                    (photo) => {
                      setUrl(photo)
                    }
                } 
              />
              { url === 'x' && <Message msg={PICTURE_MESSAGE} status={errMsgStyle} /> }
            </div>
                                
            <div 
              className="items-center gap-5 sm:flex flex justify-content-between mt-2"
            >                                       
              <button 
                className="px-3 py-2 btn btn-danger col-md-2 text-white fs-6 rounded-3"
                onClick={() => onClick() }
              >
                Cancel
              </button>
                                     
              <button 
                className="px-3 py-2 btn btn-success col-md-2 text-white fs-6 rounded-3"
                onClick={() => addSlide()}
              >
                { (loading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "Add" ) } 
              </button>                                        
            </div>


              </div>

            </div>

   </ModalBox>  
  );
}
