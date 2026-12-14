'use client'

import React, { useEffect, useState } from "react";
import "/public/assets/scss/app.scss";
import { useRouter } from "next/navigation";
import { useStore } from "@/state/store";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";
import Link from "next/link";
import kilometer from "@/util/kilometer";
import currencyFormatter from "@/util/currency-formatter";
import Image from "next/image";
import Pagination from "@/util/Pagination";
import { FiEdit } from 'react-icons/fi';
import { FaImage } from 'react-icons/fa';
import { FiEye } from 'react-icons/fi';
import { FaRegComment } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import '../css/product.css'
import { PreLoadingModal } from "../preloading";
import { ChangeProductImage } from "../ChangeProductImage";
import { USAGE_PATH } from "@/constant/Path";
import { ProductComments } from "../ProductComments";
import { DeleteProductModal } from "../DeleteProductModal";
import { ChangeSelectedCategory } from "../ChangeSelectedCategory";


const ActiveProducts = async (currentPage, perPage, user) => 
{
    const result = await fetch(`${process.env.URL}/api/users/user-active-product/${currentPage}/${perPage}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user}`
      }
    });
  
  if (!result.ok) 
  {
    //  throw new Error(`HTTP error! status: ${result.status}`);
    const res = await result.json()
    if(res.status === 401 || res.status === 500)
    {
      redirect('/login')
    }
  }
    const product = await result.json()
    return product;     
} 


export default function ActiveProduct({ user }) 
{
   const router = useRouter()

   const [currentPage, setCurrentPage] = useState(1)  
   const [perPage] = useState(100) 
   const [preload, setPreload] = useState(false)  
   const [openProductImages, setOpenProductImages] = useState(false)
   const [mode, setMode] = useState("")
   const [slug, setSlug] = useState("")  
   const [openDeleteProduct, setOpenDeleteProduct] = useState(false) 
    
   const [openMarkAsSold, setOpenMarkAsSold] = useState(false)
   const [productId, setProductId] = useState(-1)     
   const [productTitle, setProductTitle] = useState("") 
   const [deleteMessage, setDeleteMessage] = useState("") 
   const [imageUrl, setImageUrl] = useState("")   
   const [comments, setComments] = useState("")
   const [categoryId, setCategoryId] = useState("")
   const [categoryName, setCategoryName] = useState("")
   const [changeCategory, setChangeCategory] = useState("")
   const [closeCommentDialog, setCloseCommentDialog] = useState(false)

    
   const { data, isLoading, refetch, isRefetching } = useQuery(
                                                                    { queryKey: [`active-products-${currentPage}-${perPage}`, currentPage, perPage, user], 
                                                                      queryFn: () => ActiveProducts(Number(currentPage), Number(perPage), user),
                                                                      refetchOnWindowFocus: true,
                                                                      refetchOnMount: true, 
                                                                      gcTime: 0, staleTime: 0  
                                                                    }
                                                               )
  if(!isLoading)
  {
    // console.log(data)
  }
  useEffect(() => 
  {

  }, [productId])

  useEffect(() => 
  {

  }, [comments])

  useEffect(() => 
  {

  }, [openDeleteProduct])

  useEffect(() => 
  {

  }, [categoryId])

  return (
    <>
      
      <div 
        className="pe-1 pt-2 border"
        style={{ marginTop: '-2px' }}
      >


      {
        isLoading && !isRefetching &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <ClipLoader color="#36d7b7" size={50} loading={true} /> 
         </div>
      }
      {
        isLoading && isRefetching &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <ClipLoader color="#36d7b7" size={50} loading={true} /> 
         </div>
      }   
      {  
          !isLoading && (data?.data?.product_advert?.noOfPages > 0) && <>
            <div 
              className="container px-2 me-3 border-2 border-secondary d-flex justify-content-center align-items-center mb-5"
            >
              <h6 
                className='fw-bold w-100 p-3 text-uppercase'
              >
                Active Products
              </h6>
              <h6 className="flex justify-content-center align-items-center text-nowrap">Page {currentPage} of {data?.data?.product_advert?.noOfPages}</h6>
            </div>
          </>
      } 
      {
        !isLoading && (data?.data?.product_advert?.product?.length === 0) &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <div 
              className="mx-auto"
            >
              <h6>No Active Product</h6>
              <button type="button" class="btn btn-success mt-3 ms-3">Add Product</button>
           </div>
         </div>
      } 

      <div 
        className="container"
      >
        <div 
          className="list-car-grid-4 gap-4"
          style={{ marginTop: '-30px' }}
        >

          {
            !isLoading && (data?.data?.product_advert?.noOfPages > 0) && data?.data?.product_advert?.product.map((product, index) => {
              return (
                <div 
                  key={index}
                  className="box-car-list onHover around"
                >  
                  <div 
                    className="image-group relative"
                  >
                    <div 
                      className="top flex-two"
                    >
                      <ul 
                        className="d-flex gap-8"
                      >
                        <li 
                          className="flag-tag success"
                          style={{ backgroundColor: 'green' }}
                        >
                          {product?.condition}
                        </li>
                      </ul>
                      <div 
                        className="year flag-tag"
                      >
                        {product.year}
                      </div>
                    </div>
                    <div 
                      className="img-style position-relative overflow-hidden d-flex justify-content-center align-items-center"
                      style={{ maxHeight: '190px' }}
                      onClick={() => 
                      {
                        router.push(`/user-product-detail/${product?.slug}`)
                      }
                      }
                    >
                      <Image
                        className="lazyload w-100 h-100 object-fit-cover"
                        alt="image"
                        src={`${product?.face_image}`}
                        width={100}
                        height={100}
                      />
                      <Image
                        className="lazyload object-fit-cover position-absolute top-50 start-50 translate-middle pe-none"
                        alt="image"
                        src={`${USAGE_PATH.WATER_MARK}water_mark.png`}
                        width={50}
                        height={50}
                        style={{ width: '140px', zIndex: 1 }}
                      />                      
                    </div>
                  </div>
                  <div 
                    className="content"
                  >
                    <div 
                      className="text-address"
                    >
                      {/* <p className="text-color-3 font">{product.type}</p> */}
                    </div>
                    <h5 
                      className="link-style-1"
                    >
                      <Link
                        href={`/listing-detail-v1/${product.id}`}
                        style={{ color: '#27973f', fontWeight: 'bold' }}
                      >
                        {product.title}
                      </Link>
                    </h5>
                    <div 
                      className="icon-box flex flex-wrap"
                      style={{ marginBottom: '10px' }}
                    >
                      {
                        product?.mileage !== '0km' &&
                        <div 
                          className="icons flex-three"
                        >
                          <i className="icon-autodeal-km1" />
                          {/* <span>{product.km.toLocaleString()} kms</span> */}
                          {/* { (product?.mileage != '0km') && product?.mileage } */}
                          {/* { product?.mileage/1000 } */}
                          { product?.mileage !== '0km' ? product?.mileage : '' }
                        </div>
                      }
                      <div 
                        className="icons flex-three"
                      >
                        <i className="icon-autodeal-diesel" />
                        <span>{product.fuel}</span>
                      </div>
                      <div 
                        className="icons flex-three"
                      >
                        <i className="icon-autodeal-automatic" />
                        <span>{product.transmission}</span>
                      </div>
                    </div>
                    <div 
                      className="money fs-18 fw-5 lh-4"
                      style={{ color: '#2b58da', fontWeight: 'bolder' }}
                    >
                      {/* ${product.price.toLocaleString()} */}
                      { currencyFormatter(product?.price) }
                    </div>
                               
                  </div>
                  <div 
                    className="d-flex justify-content-between gap-3 p-3 border border-1 border-shadow"
                  >
                    <FaImage 
                      size={18} 
                      color="#007acc" 
                      className="cursor-pointer icon_hover" 
                      onClick={() => {
                        // setcategoryId(product?.tb_id)
                        // alert(product?.tb_id)
                        setProductId(product?.tb_id)
                        setProductTitle(product?.title)
                        setOpenProductImages(true)
                      }}
                    />
                    <FiEye 
                      size={18} 
                      color="#333" 
                      className="cursor-pointer icon_hover" 
                      onClick={() => 
                        {
                          router.push(`/user-product-detail/${product?.slug}`)
                        }
                      }
                    />
                    <div 
                      className="flex gap-2"
                      onClick={() => {
                        setComments(product?.comments)
                        setCloseCommentDialog(true)
                      }}
                    >
                      <FaRegComment 
                        size={18} 
                        color="#333" 
                        className="cursor-pointer icon_hover"
                      />
                      <div 
                        className=""
                        style={{ marginTop: '-1px' }}
                      >
                        {product?.comments_count}
                      </div>                      
                    </div>

                    <FiEdit 
                      size={18} color="#333" 
                      className="cursor-pointer icon_hover" 
                      onClick={() => {
                        setMode('UA')
                        setSlug(product?.slug)
                        setPreload(true)
                      }}
                    />
                    <MdDelete 
                      size={22} 
                      color="red" 
                      className="cursor-pointer icon_hover"                         
                      onClick={() => {
                        // console.log(product?.face_image, product?.tb_id, product?.title)
                        setImageUrl(product?.face_image)
                        setProductId(product?.tb_id)
                        setProductTitle(product?.title)
                        setDeleteMessage(`You are about to delete this product`)
                        setOpenDeleteProduct(true)
                      }}
                    />
                    <HiOutlineSquare3Stack3D 
                      size={22} 
                      color="green" 
                      className="cursor-pointer icon_hover" 
                      onClick={
                        () => 
                        {
                          setCategoryId(product?.category_id)
                          setCategoryName(product?.category_name)
                          setProductId(product?.tb_id)
                          setChangeCategory(true)
                        }
                      }
                    />
                  </div>
                </div>
              )
        })          
      }

      </div>
      </div>


      <div 
        className="container p-5"
      >
        <div 
          className="mt-14"
        >
          { 
            !isLoading && isRefetching && (data?.data?.product_advert?.noOfPages > 0) && 
              <Pagination 
                onClick={(data) => {
                  setCurrentPage(data)
                    setTimeout(() => {
                        refetch()   
                    }, 1000)
                  } 
                } 
                perPageNo={perPage} 
                currentPageNo={currentPage} 
                noOfPages={data?.data?.product_advert?.noOfPages} 
                hasNextPage={data?.data?.product_advert?.hasNextPage} 
                hasPreviousPage={data?.data?.product_advert?.hasPreviousPage} 
              />    
          }
        </div>
        
        <div className="mt-14">
          { 
            !isLoading && !isRefetching && (data?.data?.product_advert?.noOfPages > 0) && 
              <Pagination 
                onClick={(data) => {
                  setCurrentPage(data)
                  setTimeout(() => {
                    refetch()   
                  }, 1000)
                } 
              } 
              perPageNo={perPage} 
              currentPageNo={currentPage} 
              noOfPages={data?.data?.product_advert?.noOfPages} 
              hasNextPage={data?.data?.product_advert?.hasNextPage} 
              hasPreviousPage={data?.data?.product_advert?.hasPreviousPage} 
              />    
          }
        </div>      
      </div>

    </div>

    {
      openProductImages &&
        <ChangeProductImage 
          onClick={() => {
            refetch()
            setOpenProductImages(false)
          } } 
          imageModal={openProductImages} 
          imageId={productId} 
          imageUrl={""} 
          mode={""} 
          title={productTitle}
          productId={productId} 
          callAgain={() => {
            refetch()
          }
         } 
         user={user}
        />
    }    


    {
      preload && 
        <PreLoadingModal 
          onClick={() => {
            setPreload(false)
          }} 
          preLoadModal={preload} 
          slug={slug}
          mode={mode}
          user={user}
        />
    }

    { 
      closeCommentDialog && 
        <ProductComments onClick={(e) => 
          { 
            setCloseCommentDialog(false) 
          }
        } closeCommentDialog={closeCommentDialog} 
        messages={comments} 
        productName={data?.data?.product_advert?.product?.title} 
      /> 
    }

    { 
      openDeleteProduct && 
          <DeleteProductModal
             onClick={() => {
               setOpenDeleteProduct(false)
             } } 
             openDeleteProduct={openDeleteProduct}
             message={deleteMessage}
             productName={productTitle} 
             imageProductUrl={imageUrl} 
             productId={productId} 
             callAgain={
              () => {
                setOpenDeleteProduct(false)
                refetch()
             }
            }  
            user={user}      
          /> 
    } 

    { 
      changeCategory && 
          <ChangeSelectedCategory
             onClick={() => {
               setChangeCategory(false)
             } } 
             changeCategory={changeCategory}
             categ={categoryId}
             productId={productId}
             categName={categoryName}
            user={user}       
          /> 
    }    

   </>
  );
}
