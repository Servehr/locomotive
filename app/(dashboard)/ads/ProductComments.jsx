import ModalBox from "@/components/Modal";
import { FaRegComment } from "react-icons/fa";



export const ProductComments = ({ onClick, closeCommentDialog, messages, productName })  =>
{
        return (
                <>

                <ModalBox
                  isOpen={closeCommentDialog}
                  onClose={onClick}
                  title="Processing"
                  size="modal-md"
                  footerContent={''}
                >

                  { 
                    (messages.length > 0) &&
                      <div 
                        className="flex gap-3 ms-3"
                     >
                       <h1 
                         className='w-100 fs-4'
                       >
                         All comments on {productName}
                       </h1>
                     </div>
                  }
                  {
                     (messages.length === 0) &&
                      <div 
                        className="d-flex flex-column w-100 justify-content-center align-items-center fs-5 mt-5 align-seft-start"
                        style={{ height: '100px', paddingTop: '30px' }}
                      >
                        <div 
                          style={{ fontSize: '80px' }}
                        >
                          <p 
                            className="fs-6 mb-3 text-danger fw-bold"
                          >
                            No Comment
                          </p>
                          <FaRegComment style={{ marginLeft: '10px' }} />
                        </div>  
                      </div>
                  }
                  <div 
                     className='overflow-y-auto p-2 align-seft-start mb-4'
                     style={{ fontSize: '15px', height: '400px' }}
                  >
                     { 
                        (messages.length > 0) &&
                        <div className="mt-1">
                          {
                             messages &&
                             messages.length > 0 &&
                             messages?.map((msg, index) => {
                               return (
                                <>
                                   <div 
                                     className="w-full border border-1 h-23 p-2 my-3" key={index}
                                   >
                                     {msg.comments}
                                   </div> 
                                </> 
                             )
                           })        
                         }
                        </div>
                    }
                  </div>                  
                </ModalBox>                        
                </> 
        );
}
