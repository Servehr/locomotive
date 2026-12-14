'use client'

import React, { useEffect, useMemo, useState } from "react";
import "/public/assets/scss/app.scss";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";
import Pagination from "@/util/Pagination";
import { FaRegComment } from 'react-icons/fa';
import '../css/product.css'
import { BsFileEarmark, BsFillPersonFill, BsHourglassSplit, BsTrash3Fill } from "react-icons/bs";
import { Show } from "@/util/Show";
import { Table } from "@/components/Table";
import { ProductComments } from "../../ads/ProductComments";
import { DeleteAdvertModal } from "./DeleteAdvertModal";
import { VerifyProductModal } from "./VerifyProductModal";
import { ViewUserInfo } from "./ViewUserInfo";
import { ViewProductDetail } from "./ViewProductDetail";


const GetAdverts = async (searchQuery, currentPage, perPage, user) => 
{
  let theQuery = searchQuery.trim()
  let endPoint = (theQuery.length === 0) ? `/api/market-place/products/${currentPage}/${perPage}` :  `/api/market-place/products/${currentPage}/${perPage}/${theQuery}`
  let ApiUrl = `${process.env.URL}${endPoint}`
  
  const result = await fetch(ApiUrl, {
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


export default function Enlisting({ user }) 
{
  const pages = [50, 100, 200, 350, 500, 1000]
  const [currentPage, setCurrentPage] = useState(1)  
  const [perPage, setPerPage] = useState(pages[0])  
  const [searchQuery, setSearchQuery] = useState("")

  const { data, isLoading, refetch, isRefetching } = useQuery({ queryKey: [`get-all-product-on-admin-side`, currentPage, perPage, searchQuery, user], queryFn: () => GetAdverts(searchQuery, currentPage, perPage, user)})
  // if(!isLoading)
  // {
  //   console.log(data)
  // }
  const [open] = useState(false)
  const [showModal] = useState(false)
  const [employeeId] = useState('')
  const [isItThis] = useState('')  
  const [openModal] = useState(false)  
        
  const [openDeleteProduct, setOpenDeleteProduct] = useState(false)

  const [openViewInfo, setOpenViewInfo] = useState(false)
  const [viewUserInfo, setOpenViewUserInfo] = useState(null)

  const [productDetail, setopenProductDetail] = useState(false)
  const [productInfo, setOpenProductInfo] = useState(null)

  const [productComment, setProductComment] = useState("")
  const [productTitle, setProductTitle] = useState("")
  const [openComment, setOpenComment] = useState(false)

  const [verifyProduct, setOpenVerifyProduct] = useState(false)
    
  const [showingStates, setShowStates] = useState(false)

  const [refresh, setRefresh] = useState(false)  



  const displayByPageNo = (page) => 
  {   
    setPerPage(Number(page)) 
    setCurrentPage(1) 
    setTimeout(() => 
    {          
      refetch()
    }, 2000)        
  }

  useEffect(() => 
  {
    window.scrollTo(
    {
      top: 0,
      behavior: 'smooth'
    }
   )
  }, [currentPage])
    
  const tellThePost = (e) => 
  {        
    setSearchQuery(e.target.value)
    setTimeout(() => 
    {            
      callTheSearch(e)
    }, 2000)
  }
  
  const callTheSearch = (e) => 
  {        
    if (e.target.value != "") 
    {
      refetch()
    } else {
      setSearchQuery("")       
      refetch()                            
    }
  }  

  useEffect(() => 
  {
    setRefresh(false)
  }, [open, showModal, employeeId, isItThis, openModal, showingStates, refresh])
  
  const refetcch = () => 
  {
    refetch()
  }

  useEffect(() => 
  {
    refetcch()
  }, [perPage, searchQuery])
  
  const ShowStates = (page) => 
  {
     console.log(page)
     setShowStates(true)
  }

  const ViewInfo = (x, data) => 
  {
    setOpenViewUserInfo(data)
    setOpenViewInfo(x)
  }

  const ProductDetail = (x, data) => 
  {
    setOpenProductInfo(data)
    setopenProductDetail(x)
  }

  const DeleteProduct = (x, data) => 
  {
    setOpenProductInfo(data) 
    setOpenDeleteProduct(x)       
  }

  const openVerify = (x, data) =>
  {
    setOpenProductInfo(data)  
    setOpenVerifyProduct(x)
  }  

  const ViewComment = (x, title, comments) =>
  {
    setProductComment(comments)
    console.log(title)
    console.log(comments)
    setProductTitle(title)
    setOpenComment(x)
  }

  const productAdverts = useMemo(
    () => [
      {
        header: 'Name',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'fullname',
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Title',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'title',
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Price',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'price',
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Country',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'country',
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'State',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'state',
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Mileage',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'mileage',
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Comments',
        cell: (row) => {
          const value = row.renderValue()
          const title = value?.title
          const comments = value?.comments

          return (
              <>
                {/* { */}
                  <div 
                     className="px-2 py-2 font-semibold cursor-pointer text-xs hover:text-white rounded-xl bg-yellow-400 hover:bg-yellow-700"
                     onClick={() => ViewComment(true, title, comments)}
                  >
                    <FaRegComment size={18} color="#333" className="cursor-pointer icon_hover ms-2"/> 
                    <span 
                      className="text-danger fw-bold ms-1 pt-2" 
                      style={{ fontSize: '13px', marginTop: '3px' }}
                    >
                      { comments?.length }
                    </span>
                  </div>
                 {/* } */}
              </>
          )
        },
        accessorKey: 'user_comment',
        maxSize: 20,
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Status',
        cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
        accessorKey: 'status',
        maxSize: 20,
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'User Information',
        cell: (row) => (<a href="#" onClick={() => ViewInfo(true, row.renderValue())}><BsFillPersonFill className="fs-5" /></a>),
        accessorKey: 'user',
        maxSize: 20,
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Product Detail',
        cell: (row) => (<a href="#" onClick={() => ProductDetail(true, row.renderValue())}><BsFileEarmark className="fs-6" /></a>),
        accessorKey: 'product_information',
        maxSize: 20,
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Verify',
        cell: (row) => (<a href="#" onClick={() => openVerify(true, row.renderValue())}><BsHourglassSplit style={{ width: '16px', height: '16px', color: 'red' }} /></a>),
        accessorKey: 'product',
        maxSize: 20,
        meta: {
          cellClassName: 'align-top',
        }
      },
      {
        header: 'Delete',
        cell: (row) => (<a href="#" onClick={() => DeleteProduct(true, row.renderValue())}><BsTrash3Fill style={{ width: '16px', height: '16px', color: 'red' }} /></a>),
        accessorKey: 'product',
        maxSize: 20,
        meta: {
          cellClassName: 'align-top',
        }
      }
   ],[])  
  

  return (
    <>
      <div 
        className="container"
      >                 
         <div 
           className="flex row p-3"
         >
           <div 
             className="col-4 col-md-2"
           >
              <select 
                className="form-select form-select-lg fs-6 py-3" 
                defaultValue={null}
                aria-label="Default" 
                style={{ fontSize: '7px' }}
                onChange={(e) => {
                  setCurrentPage(1)
                  displayByPageNo(Number(e.target.value));
                }}
              >
                {
                  pages?.map((pageSize) => (
                    <option 
                      key={pageSize} value={pageSize}
                    >
                      {pageSize}
                    </option>
                  ))
                }
              </select>
           </div>

           <div 
             className="col-8 col-md-10"
           >
            <input 
              type="tel" className="form-control py-3 border border-1" id="phone" placeholder="" 
              defaultValue={null}
              onKeyUp={tellThePost}                    
            />
           </div>
         </div>

         <div 
           className="row"
         >
          {
            isLoading && !isRefetching &&  <div          
              className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
              style={{ height: '500px' }}
            >
              <div 
                className="mx-auto"
              >
                <ClipLoader color="#36d7b7" size={50} loading={true} />
              </div>
            </div>
          }
          {
            isLoading && isRefetching  &&  <div 
              className="flex md:d-flex xl:flex-row h-[400px] justify-center items-center mt-20"
            >
              <ClipLoader color="#36d7b7" size={50} loading={true} />
            </div>
          }
          {  
              !isLoading && (data?.data?.product_advert?.product.length === 0) && <>
                <div 
                  className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
                >
                  <p 
                    className="fs-3 fw-bold text-success"
                  >
                    No Product Yet
                  </p>
                </div>
              </>
          }
                  
          {  
            !isLoading && (data?.data?.product_advert?.product.length === 0) && searchQuery && <>
              <div 
                className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
              >
                <p 
                  className="fs-3 fw-bold text-success"
                > 
                  No Product Found For {searchQuery}
                </p>
              </div>
            </>
          }     

          {
            !isLoading && (data?.data?.product_advert?.product.length > 0) && 
              <div 
                className="mb-3 mt-1 mx-auto pb-8 rounded-none overflow-x-scroll overflow-y-hidden"
              >                              
                <Table
                  data={data?.data?.product_advert?.product} 
                  columns={productAdverts} 
                  showNavigation={false} 
                  searchPlaceHolder='search for employees ...' 
                  path='students' 
                  from='students' 
                  pageNos={pages}
                  onClick={(no) => {
                   setPerPage(no)
                  }}
                  searchTerm={(word) => {
                   setSearchQuery(word)
                  }}
                />                       
              </div>
          }               

         </div>

         <div className="p-2"></div>

         <div 
           className="row"
         >
            { 
              !isLoading && !isRefetching && (data?.data?.product_advert?.product.length > 0) && 
                <Pagination onClick={(data) => {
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
            { 
              !isLoading && isRefetching && (data?.data?.product_advert?.product.length > 0) && 
                <Pagination onClick={(data) => {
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

         <div className="p-5"></div>

      </div>

      {
        <ProductComments onClick={(e) => 
            { 
              setOpenComment(false) 
            }
          } closeCommentDialog={openComment} 
          messages={productComment} 
          productName={productTitle} 
        /> 
      }

      {
         setOpenDeleteProduct && <>
            <DeleteAdvertModal 
              openDeleteProduct={openDeleteProduct} 
              product={productInfo}
              user={user} 
              onClick={() => {                                
                refetch()
                setOpenDeleteProduct(false)
              }}            
            />
         </>
      }

      { 
        verifyProduct &&  <VerifyProductModal
          openVerifyProduct={verifyProduct}
          product={productInfo}
          user={user} 
          onClick={() => {                              
            refetch()
            setOpenVerifyProduct(false)
          }}
        />
      }  

      { 
        openViewInfo &&  
          <ViewUserInfo 
            onClick={() => {
              setOpenViewInfo(false)
            }} 
            openViewUserDetailModal={openViewInfo} 
            info={viewUserInfo} 
            user={user}  
          />
      }  

    { 
      productDetail &&  <ViewProductDetail
        openViewProductDetail={productDetail} 
        product={productInfo}
        onClick={() => {                              
          refetch()
          setopenProductDetail(false)
        }}
        user={user}
      />
    }              

    </>
  );
}
