import { useState, useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { ClipLoader, PuffLoader, ScaleLoader } from "react-spinners"
import Image from 'next/image'
import { HiOutlineTrash } from "react-icons/hi2"
import Message from "@/app/shared/Message"
import axios from "axios"
import { AddProductImage } from "./AddProductImage"
import ModalBox from "@/components/Modal"
import { DeleteProductImage } from "./DeleteProductImage"
// import { Modal } from "../../../../../components/modal/Modal"
// import Message from "../../../../../components/shared/Message"
// // import { USAGE_PATH } from "../../../../../constant/Path"
// import { AddProductImage } from "./AddProductImage"
// import { DeleteImageModal } from "./DeleteModal"
// import { useProduct } from "../../../../hook/market-place/useProduct"
// import api from "../../../../api/api"


const ProductImages = async (productId, user) => 
{
  const result = await fetch(`${process.env.URL}/api/users/product-images/${Number(productId)}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${user}`
    }
  });

  if (!result.ok) 
  {
    const res = await result.json()
    if(res.status === 401 || res.status === 500)
    {
      redirect('/login')
    }
    // throw new Error(`HTTP error! status: ${result.status}`);
  }
  const productImages = await result.json()
  return productImages;
}   


export const ChangeProductImage = ({onClick, imageModal, imageId, imageUrl, mode='view', productId, title, callAgain, user})  =>
{
    const { data, isLoading, refetch } = useQuery(
                                                   { 
                                                      queryKey: [`all-product-images`, productId], 
                                                      queryFn: () => ProductImages(Number(productId), user),
                                                      refetchOnWindowFocus: true,
                                                      refetchOnMount: true, 
                                                      gcTime: 0, staleTime: 0  
                                                   }
                                                )                                                                                             

    const [ imageOpenModal, setImageOpenModal] = useState(false)   
    const [deleteOpenModal, setDeleteModal] = useState(false)
    const [imageIdImage, setImageIdImage] = useState(-1) 
    const [productToDeleteMessage, setProductToDeleteMessage] = useState("")
    const [userProductId] = useState(productId)
    const [imageProductUrl, setImageProductUrl] = useState(imageUrl)
    const [ mainImagePosition, setMainImagePosition] = useState(-1)   
    const [markPosition, setMarkPosition] = useState(-1)
    const [deletePosition, setDeletePosition] = useState(-1);
    const [theProductId, setProduct] = useState(-1)
 
    const [errMsgStyle, setErrMsgStyle] = useState('')
    const [errorMessage, setErrorMessage] = useState("")
    const [facingImage, setFacingImage] = useState(false)


    useEffect(() => 
    {

    }, [theProductId])

    useEffect(() => 
    {
       setErrMsgStyle('fs-5 text-danger fw-bold')
       setErrorMessage("")
    }, [])

    useEffect(() => 
    {
      
    }, [imageProductUrl])

    useEffect(() => 
    {
      
    }, [imageIdImage])

    useEffect(() => 
    {
      
    }, [productToDeleteMessage])


    const setImageFaceAdvert = async (image) => 
    {
      let ApiUrl = `${process.env.URL}/api/users/face-image`
      try 
      {
        await axios.put(ApiUrl, { image_id: image?.id, product_id: image?.product_id}, {
           headers: {
             'Authorization': `Bearer ${user}`
           }
        });
        setFacingImage(false)
        setErrorMessage("")
        callAgain()
        refetch() 
        //  console.log(response)
      } catch (error) {
         setFacingImage(false)
         setErrorMessage("Setting product image failed")
         setTimeout(() => 
         {
           setErrorMessage("")                                
         }, 10000)
         return false
      }  
    } 
    

    return (
         <>
            <ModalBox
              isOpen={imageModal}
              onClose={onClick}
              title="Processing"
              size="modal-md"
              footerContent={''}
            >

              {
                 !data?.data && <div 
                  className="p-5 d-flex justify-content-center align-items-center"
                  style={{ height: '200px' }}
                >
                  <ClipLoader color="#36d7b7" size={50} loading={true} /> 
                </div>
              }

              { 
              
                data?.data && 
                <>
                  <div 
                    className="container"
                  >
                     <div 
                        className="row mx-1 mt-2 py-2 p-md-2 flex justify-content-center align-items-center border border-2 border-info box-shadow rounded-3"
                      >
                        <div 
                          className="col-8 col-md-10"
                        >
                          <h5 className='fw-bold text-lg mb-2 text-left justify-content-left'>{title}</h5>
                        </div>
                        <div className="col-4 col-md-2">
                          {
                            (mode != 'view') && 
                                <button type="button" className="btn btn-primary" 
                                  onClick={() => { 
                                    setProduct(productId)
                                    setImageOpenModal(true)
                                  }}
                                >
                                  Add Image
                                </button>
                          }
                        </div>
                     </div>
                      { 
                        errorMessage &&
                          <div 
                            className="row p-3 mx-2"
                          >
                            { errorMessage && <Message msg={errorMessage} status={errMsgStyle} /> }
                          </div>
                      }
                  </div>

                  <div 
                    className='container p-3'
                  >
                    <div 
                      className="row row-cols-1 row-cols-sm-3 row-cols-md-4 d-flex justify-content-md-center gap-md-5 overflow-y-auto"
                      style={{ maxHeight: '600px', overflow: 'hidden' }}
                    >
                      {
                        data?.data && data?.data.map((image, index) => 
                        {
                            let whenSet = (image?.face_image === 1) ? `col-6 col-md-3 z-30 border border-2 position-relative px-2 py-2 pb-2 bg-info` : `col-6 col-md-3 z-30 border border-2 position-relative`

                            return (
                                    <div 
                                      className={whenSet} key={index}
                                    >
                                      <div 
                                        className={`w-100 flex justify-content-between position-absolute p-1 cursor`} style={{ zIndex: '99999999' }}
                                      >
                                        <div 
                                          className={`flag-tag rounded-4 px-2 py-1 ${index === markPosition ? 'bg-success' : 'bg-white'}`}
                                          onMouseEnter={() => {
                                            setMarkPosition(index)
                                          } }
                                          onMouseLeave={() => {
                                            setMarkPosition(-1)
                                          }}
                                          onClick={() => setImageFaceAdvert(image)}
                                        >
                                            <p
                                              style={{ fontSize: '12px', color: index === markPosition ? 'white' : 'black', cursor: 'pointer' }}
                                            >
                                                {'Mark as main image'}
                                            </p>
                                        </div>
                                        <div 
                                          className={`flag-tag rounded-4 px-2 me-2 py-1 cursor ${index === deletePosition ? 'bg-danger' : 'bg-white'}`}
                                        >
                                            <HiOutlineTrash  
                                              className={`${index === deletePosition ? 'bg-danger' : 'bg-white'}`}
                                              onClick={() => {
                                                setImageIdImage(image?.id)
                                                setProductToDeleteMessage(`You are about to delete an image`)
                                                setDeleteModal(true)
                                               } 
                                              }
                                              style={{ color: index === deletePosition ? 'white' : 'black', cursor: 'pointer' }}
                                            />
                                        </div>
                                      </div>
                                      <div 
                                          className=""
                                      >
                                        <Image
                                          className="lazyload object-fit-cover"
                                          alt={`${image.image_url}`}
                                          src={`${image.image_url}`}
                                          width={450}
                                          height={338}
                                        />
                                      </div>
                                    </div> 
                            )
                        })
                    }
                  </div>
                  </div>

                </>
                
              }
            </ModalBox>


            {
              imageOpenModal &&
                <AddProductImage
                  onClick={
                  () => {
                    refetch()
                    setImageOpenModal(false) 
                  }
                  } 
                  imageModal={imageOpenModal} 
                  productId={productId} 
                  adverProductId={userProductId}
                  user={user}
                />
            }
            
            {
              deleteOpenModal  && 
                <DeleteProductImage
                  onClickIt={() => {
                    //  onClick(false)
                     setDeleteModal(false)
                  }}
                  deleteModal={deleteOpenModal}
                  user={user}
                  imageProductUrl={imageProductUrl}
                  message={productToDeleteMessage}
                  imageId={imageIdImage}
                  productId={productId}
                  callAgain={() => {
                   refetch()
                  } 
                 }
              />
            }            

         </> 
        );
}
