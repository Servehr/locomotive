// import { USAGE_PATH } from "../../../../../constant/Path"
import ModalBox from '@/components/Modal';
import Image from 'next/image'



export const ViewUserInfo = ({onClick, openViewUserDetailModal, info, user})  =>
{
    console.log(info)
    return (
        <ModalBox
          isOpen={openViewUserDetailModal}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
            <div    
              className='row pt-1 px-5 flex justify-content-center align-item-center'
            >
                <div 
                 className="mb-4 md:w-full d-flex md:flex flex justify-content-center align-item-center border shadow rounded-3 px-2 py-3 mb-5 md:mb-5"
                 style={{ backgroundColor: '#cddcf2', height: '250px', width: '250px' }}
                >
                  <Image 
                    className=""
                    src={`${info?.image}`}
                    alt={`${info?.image}`}
                    width={300}
                    height={300}
                  />                                         
                </div>
                <div 
                  className="mb-2 w-100 d-flex gap-5 mx-4"
                >
                  <div 
                     className="w-100 col-6 border-2 border-1 shadow rounded-3 px-2 py-3"
                  >
                    {info?.firstname}
                  </div>
                  <div 
                     className="w-100 c0l-6 border-2 border-1 shadow rounded-3 px-2 py-3"
                  >
                    {info?.surname}
                  </div>
                </div> 
                <div 
                   className="mb-2 w-100 d-flex gap-5"
                >
                   <div 
                      className="w-100 c0l-6 border-2 border-1 shadow rounded-3 px-2 py-3"
                   >
                        {info?.phone}
                   </div>
                   <div 
                     className="w-100 c0l-6 border-2 border-1 shadow rounded-3 px-2 py-3"
                   >
                      {info?.email}
                   </div>
                </div> 
                <div 
                  className="mb-2 w-100 d-flex border-1 shadow rounded-3 py-3 mb-md-5"
                >
                    {info?.user_type}  
                </div>  
                <div 
                    className="items-center gap-5 flex justify-content-center align-item-center mx-0 mb-5 mt-2"
                >                                       
                <button 
                    className="px-5 py-3 btn btn-danger text-white rounded-3"
                    style={{ fontSize: '12px' }}
                    onClick={() => onClick() }
                >
                    Cancel
                </button>
                </div>
            </div>
        </ModalBox>      
    );
}
