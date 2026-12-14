import DOMPurify from "dompurify"
import { useQuery } from "@tanstack/react-query"
import { BeatLoader, ClipLoader } from "react-spinners"
import Image from 'next/image'
import ModalBox from "@/components/Modal"
import { useEffect, useState } from "react"
import delay from "delay"
import toast from "react-hot-toast"



const GetProductDetail = async (productId, user) => 
{
   let endPoint = `/api/market-place/product/${productId}`
   let ApiUrl = `${process.env.URL}${endPoint}`
   console.log(ApiUrl)
   const response = await fetch(`${ApiUrl}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
       'Authorization': `Bearer ${user}`
     }
   });
     
   if(!response.ok)
   {
     if(response.status === 401 || response.status === 403)
     {
       localStorage.clear()
       window.location.href = '/'
     }
     throw new Error(`HTTP Error! status: ${response.status}`)
   }     
   return await response.json()   
} 



export const ViewProductDetail = ({onClick, openViewProductDetail, product, user})  =>
{   
   const [loading, setIsLoading] = useState(false)

    const { data, isLoading, refetch, isRefetching } = useQuery({ queryKey: [`get-all-product`, product?.tb_id, user], queryFn: () => GetProductDetail(product?.tb_id, user)})
  

    useEffect(() => 
    {

    }, [loading])

    const placeAdvert = async (imageId) => 
    {  
      setIsLoading(true)
      await delay(2000) 

      let ApiUrl = `/api/market-place/image-as-advert`
      const result = await fetch(`${process.env.URL}${ApiUrl}`, {
        method: 'PUT',
          headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        },
        body: JSON.stringify({ image_id: imageId, product_id: product?.tb_id })
      });

      if (!result.ok) 
      {         
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }
        
        const resp = await result.json()
        console.log(resp)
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
        toast.success(rexponse?.message, 
        {
          position: "top-center",
        });
        setIsLoading(false)
        refetch()       
      }
    }     

    return (
        <ModalBox
          isOpen={openViewProductDetail}
          onClose={onClick}
          title="''"
          size="modal-lg"
          footerContent={''}
        >
          {
            isLoading && !isRefetching &&  <div 
               className="flex md:d-flex xl:flex-row justify-center items-center mt-20"
               style={{ height: '400px' }}
            >
              <ClipLoader color="#36d7b7" size={50} loading={true} />
            </div>
          }
          {
            isLoading && isRefetching  &&  <div 
               className="flex md:d-flex xl:flex-row justify-center items-center mt-20"
               style={{ height: '400px' }}
            >
              <ClipLoader color="#36d7b7" size={50} loading={true} />
            </div>
          }
          {
            !isLoading && data?.data && <div 
                className='overflow-y-auto overflow-hidden p-2 align-seft-start mb-4'
                style={{ fontSize: '15px', height: '650px' }}
              >
              {/* </div><div className="px-2" style={{ height: '600px' }}> */}
              <h1 
                className='w-100 flex justify-content-center border border-1 border-info align-item-center mb-3 fs-5 fw-bold mt-3 text-secondary'
              >
                {data?.data?.title}
              </h1>
              <div 
                className='row pt-1 pb-5 pb-2 overflow-auto overflow-hidden justify-center h-[700px] px-2 px-md-4 item-center'
              >        
                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5"
                >
                  <div 
                    className="w-100 flex flex-md-colum gap-3"
                  >
                    <div 
                      className="col-12 col-md-6 flex border shadow p-3"
                    >
                      <span className="w-50 w-md-100 fs-6 fw-bold">Manufacturer</span>
                      <span className="w-50 w-md-100">{data?.data?.manufacturer}</span>
                    </div>
                    <div 
                      className="col-12 col-md-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Model</span>
                      <span className="w-50">{data?.data?.model}</span>
                    </div>
                  </div>
                </div> 

                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5"
                >
                  <div 
                    className="w-100 flex gap-3"
                  >
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Trim</span>
                      <span className="w-50">{data?.data?.trim}</span>
                    </div>
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Engine</span>
                      <span className="w-50">{data?.data?.engine}</span>
                    </div>
                  </div>
                </div> 

                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5"
                >
                  <div 
                    className="w-100 flex gap-3"
                  >
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Colour</span>
                      <span className="w-50">{data?.data?.colour}</span>
                    </div>
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Transmission</span>
                      <span className="w-50">{data?.data?.transmission}</span>  
                    </div>
                  </div>
                </div> 

                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5"
                >
                  <div 
                    className="w-100 flex gap-3"
                  >
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Year</span>
                      <span className="w-50">{data?.data?.year}</span>
                    </div>
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Country</span>
                      <span className="w-50">{data?.data?.country}</span>      
                    </div>
                  </div>
                </div>  


                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5"
                >
                  <div 
                    className="w-100 flex gap-3"
                  >
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">State</span>
                      <span className="w-50">{data?.data?.state}</span>
                      <span>{data?.data?.state}</span>
                    </div>
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Location</span>
                      <span className="w-50">{data?.data?.location}</span>       
                    </div>
                  </div>
                </div>  


                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5"
                >
                  <div 
                    className="w-100 flex gap-3"
                  >
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">State</span>
                      <span className="w-50">{data?.data?.state}</span>
                    </div>
                    <div 
                      className="col-6 flex border shadow p-3"
                    >
                      <span className="w-50 fs-6 fw-bold">Mileage</span>
                      <span className="w-50">{data?.data?.mileage}</span>            
                    </div>
                  </div>
                </div>  


                <div 
                   className="mb-4 w-100 d-flex md:flex gap-5 border border-2 p-2"
                >
                  <div 
                    className="w-100 flex-column gap-3"
                  >
                    <span className="w-100 fs-6 fw-bold mb-5">Description</span>
                    <div style={{ padding: '8px' }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data?.data?.description) }} ></div>
                    
                  </div>
                </div>                               

                { 
                   data?.data?.images && (data?.data?.images.length > 0) && data?.data?.images.map((img, index) => {
                      let cssStyle = (Number(img.face_image) === 1) ? "col-12 border border-2 mb-2 p-2 position-relative border border-2 bg-info" : "col-12 border border-2 mb-2 position-relative"
                                                
                      return (
                        <div 
                          className={cssStyle} key={index}
                          // style={{ height: '600px' }}
                        >
                          {/* <img src={`${USAGE_PATH.PRODUCT_FACE}${img.image_url}`} alt="product images" /> */}
                          <Image 
                            className="w-100 h-auto object-fit" 
                            src={`${img.image_url}`}
                            alt={`${img.image_url}`}
                            width={700}
                            height={700}
                          />
                          <button 
                            onClick={() => {
                              placeAdvert(img?.id)
                            }} 
                            className='rounded-3 p-3 m-5 btn btn-warning text-black position-absolute top-0 start-0 z-5'
                            style={{ fontSize: '13px' }}
                          >
                            { (loading === true) ? ( <BeatLoader size={9} color="#fff" className="text-white" />) : ( "place as advert" ) }  
                          </button>
                        </div> 
                      )                                                       
                    }) 
                } 
                </div>
                            
                {/* <div 
                  className="items-center gap-5 mt-5 sm:flex flex justify-between mb-2 mx-0 mt-5"
                >                                       
                  <button 
                    className="p-5 bg-red-600 text-white font-semibold text-sm rounded-xl w-max"
                    onClick={() => onClick() }
                  >
                    Cancel
                  </button>
                </div> */}

            </div>
          }
        </ModalBox>  
    );
}
