import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import ModalBox from "./Modal"
import { ClipLoader } from "react-spinners"


export const Retrieval = ({onClick, isModalOpen})  =>
{
     useEffect(() => 
     {
        
     }, []) 

     return (
        <ModalBox
            isOpen={isModalOpen}
            onClose={onClick}
            title="Processing"
            size="modal-md"
            footerContent={''}
        >
          <div 
            className="p-5 flex justify-content-center align-content-center"
          >
            <ClipLoader color="#36d7b7" size={50} loading={true} /> 
          </div>
        </ModalBox> 
     );
}
