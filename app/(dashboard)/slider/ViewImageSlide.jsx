import SingleImageUpload from "@/app/shared/SingleImageUpload";
import ModalBox from "@/components/Modal";
import Image from "next/image";
import { useEffect, useState } from "react"


export const ViewImageSlide = ({onClick, toogleImageSlider, data})  =>
{
     
   const [url, setUrl] = useState("");
   const [processAdvert, setProcessAdvert] = useState(false)
    
    return (
        <ModalBox
          isOpen={toogleImageSlider}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
            {/* { errorMessage && <Message msg={errorMessage} status={errMsgStyle} />  } */}
                            
            <div 
              className="items-center gap-2 sm:flex flex justify-content-between mb-2 mx-0 "
            >                                       
               {/* <button 
                 className="p-3 btn btn-danger -mt-n5 text-white font-semibold text-sm rounded-xl w-max"
                 onClick={() => onClick() }
               >
                 Cancel
               </button> 
               */}
            </div>
            <div 
              className='w-100 pb-5 flex overflow-y-auto justify-content-center item-center'
            >
              <Image 
                src={data?.image_url}
                width={700}
                height={700}
                className="border border-2 border-info"
              /> 
              {/* <div 
                className="mb-4 w-50 d-flex md:flex border-2 border-shadow rounded-lg px-5 py-2 mb-5 md:mb-0"
              >                                     
              </div> */}
            </div>
            {/* <div 
               className="flex justify-content-center p-3 col-md-12"
            >
               <SingleImageUpload
                 width={0} 
                 space={""} 
                 ICloudColour={""} 
                 onClick={
                 (photo) => {
                   setProcessAdvert(true)
                   setUrl(photo)
                 }
                } 
               />
               { url === 'x' && <Message msg={PICTURE_MESSAGE} status={errMsgStyle} /> }
            </div> */}
        </ModalBox> 
    );
}
