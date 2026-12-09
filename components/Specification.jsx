import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import ModalBox from "./Modal"
import { ClipLoader } from "react-spinners"


export const Specification = ({onClick, openSpecification, detail})  =>
{
     useEffect(() => 
     {
        
     }, []) 

     return (
        <ModalBox
            isOpen={openSpecification}
            onClose={onClick}
            title="Processing"
            size="modal-md"
            footerContent={''}
        >
                    <div 
                        className='w-100 px-5 py-3 overflow-y-auto justify-content-center mt-5 px-md-3 justify-item-center'
                        style={{ height: '600px', paddingRight: '10px', paddingLeft: '10px' }}
                    >        
                        <div 
                            className="flex-col align-content-center"
                        >
                          <div className="row">
                            {
                                  detail?.map((specification, index) => 
                                  {
                                     return (
                                            <>  
                                                <div key={index}
                                                    className="mb-2 col-md-6 flex justify-content-between gap-5 border-2 border-secondary shadow rounded-3 py-2 px-1 px-md-3 mb-md-2"
                                                >
                                                    <span 
                                                        className="col fw-bold text-primary me-3"
                                                    >
                                                        {specification?.name}
                                                    </span>
                                                    -
                                                    <span 
                                                        className="col ms-5 fw-bold"
                                                    >
                                                        {specification?.value}
                                                    </span>
                                                </div>
                                            </>
                                     )
                                  })
                            }
                            </div>
                        </div>
                    </div>
                    <div
                        className="p-4 mt-8 px-5 bg-blue-600 hover:bg-blue-800 rounded-xl text-white cursor-pointer text-center"
                        onClick={
                            () => {
                                onClick()
                            }
                        }
                    >
                        Close
                    </div>
        </ModalBox> 
     );
}
