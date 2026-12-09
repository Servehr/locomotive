"use client"

import React, { useEffect, useState } from "react";
import Link from "next/link"
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from 'next/navigation'
import { fetchDealerListing } from "@/actions/dealer.action";
import { HiArrowLeft, HiArrowPath, HiHome, HiMiniPhoneArrowUpRight } from "react-icons/hi2"
import { HiLocationMarker } from "react-icons/hi"
import { useParams } from 'next/navigation'
import kilometer from "@/util/kilometer";
import currencyFormatter from "@/util/currency-formatter";
import { BsGeoAltFill } from "react-icons/bs";
import Pagination from "@/util/Pagination";



export default function DealerList({ params }) 
{
  const user = useParams()

  console.log(user)

  const [currentPage, setCurrentPage] = useState(1)  
  const [perPage] = useState(20)
  const [company, setCompany] = useState("")
  const router = useRouter()

  const { data, isLoading, isRefetching, refetch } = useQuery(
                                                      { queryKey: [`user-dealar-listing-${currentPage}-${perPage}`, currentPage, perPage, Number(user.id)], 
                                                        queryFn: () => fetchDealerListing(Number(currentPage), Number(perPage), Number(user.id)),
                                                        refetchOnWindowFocus: true,
                                                        refetchOnMount: true, 
                                                        gcTime: 0, staleTime: 0  
                                                      }) 
  if(!isLoading)
  {
    // setCompany(data?.additions?.company_name)
  }

  useEffect(() => 
  {
     window.scrollTo(
       {
          top: 0,
          behavior: 'smooth'
       }
     )
  }, [])
    
  useEffect(() => 
  {
     window.scrollTo(
       {
          top: 0,
          behavior: 'smooth'
       }
     )
  }, [currentPage]) 

  const searchDealer = (e) => 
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

  const getyear = (datee) => 
  {
     const specificDate = new Date(datee)
     return specificDate.getFullYear()
  }

  return (
    <>

    <section 
      className="container-fluid"
      style={{ paddingTop: '5px', marginBottom: '1px', marginTop: '50px' }}
    >
        <div 
          className="flat-title"
          style={{ marginBottom: '0px' }}
        >
         <div 
            className="col-lg-12"
          >
            <div 
              className="title-inner style"
              style={{ paddingTop: '5px', paddingRight: '0px', paddingBottom: '5px', paddingLeft: '0px' }}
            >
              <div 
                className="title-group fs-12"
              >
                <Link className="home fw-6 text-color-3" href={`/`}> Home </Link>
                <span>Used cars for sale</span>
              </div>
            </div>
          
        </div>
      </div>

      <div 
        className="p-1 mb-0"
        style={{  backgroundColor: '#d8dbec' }}
      >
        {/* style="background-image: url('your-image-url.jpg'); background-size: cover; background-position: center; background-repeat: no-repeat; height: 400px;" */}
        <div 
          className="container-fluid d-flex justify-content-center align-items-center"
          style={{ backgroundImage: 'url("/assets/images/dealer-timeline.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', height: '200px' }}
        >
          {/* color: '#6a6ab1', color: '#8da398'  */}
          <h1 
            className="display-6 fw-semibold"
            style={{ color: 'white' }}
          >
            Vendors Collection
          </h1>
        </div>
      </div>

      { 
          !isLoading &&    

        <div className="container shadow">
          <div className="row">

            <div className="col-md-8 p-3 flex ps-4">

              <div  
                className="row gap-3"
              >
                <div 
                  className="position-relative d-inline-block rounded-circle overflow-hidden" 
                  style={{ width: '100px', height: '100px', paddingLeft: '15px' }}
                >
                  <Image
                    src={`${data?.plus?.passport}`}
                    alt="Profile picture"
                    fill
                    className="object-fit-cover"
                  />
                </div>
                <div 
                  className="col"
                >
                  <div  
                    className="row"
                  >
                    <div 
                      className="flex"
                    >
                      <h3>{data?.additions?.company_name}</h3>
                    </div>

                    <div 
                      className="flex"
                    >
                      <h5>{getyear(data?.additions?.created_at)}</h5>
                    </div>

                  </div>

                </div>
              </div>

            </div>
            
            <div 
              className="col-md-4 text-white p-3"
            >
              <div 
                className="flex"
              >
                <HiMiniPhoneArrowUpRight style={{ color: 'green', fontSize: '19px', marginTop: '1px', marginRight: '8px' }} />
                <h5> {data?.plus?.phone}</h5>
              </div>

              <div 
                className="flex mt-2"
              >
                <HiLocationMarker style={{ color: 'red', fontSize: '19px', marginTop: '1px' }} />
                <h5> {data?.additions?.company_address}</h5>
              </div>            
                
            </div>


          </div>
        </div>
      } 
      
    </section> 


   
        
    <section className="tf-section" style={{ paddingBottom: '30px' }}>
      <div className="container">
        <div className="row">

          <div className="col-lg-12">
            <div className="flat-tabs themesflat-tabs">
            

              <div 
                className="content-tab"
              >
                <div 
                  className="content-inner tab-content"
                >
                  <div 
                    className="list-car-grid-4 gap-30"
                  >
                    
                    { 
                        !isLoading && data?.data?.product_advert?.product?.map((product, index) => 

  
                            <div 
                              key={index}
                              className="box-car-list onHover"
                            >  
                              <div className="image-group relative">
                                <div className="top flex-two">
                                  <ul className="d-flex gap-8">
                                    <li 
                                      className="flag-tag success"
                                      style={{ backgroundColor: 'green' }}
                                    >
                                      {product?.condition}
                                    </li>
                                    {/* <li className="flag-tag style-1">
                                      <div className="icon">
                                        <svg
                                          width={16}
                                          height={13}
                                          viewBox="0 0 16 13"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <path
                                            d="M1.5 9L4.93933 5.56067C5.07862 5.42138 5.24398 5.31089 5.42597 5.2355C5.60796 5.16012 5.80302 5.12132 6 5.12132C6.19698 5.12132 6.39204 5.16012 6.57403 5.2355C6.75602 5.31089 6.92138 5.42138 7.06067 5.56067L10.5 9M9.5 8L10.4393 7.06067C10.5786 6.92138 10.744 6.81089 10.926 6.7355C11.108 6.66012 11.303 6.62132 11.5 6.62132C11.697 6.62132 11.892 6.66012 12.074 6.7355C12.256 6.81089 12.4214 6.92138 12.5607 7.06067L14.5 9M2.5 11.5H13.5C13.7652 11.5 14.0196 11.3946 14.2071 11.2071C14.3946 11.0196 14.5 10.7652 14.5 10.5V2.5C14.5 2.23478 14.3946 1.98043 14.2071 1.79289C14.0196 1.60536 13.7652 1.5 13.5 1.5H2.5C2.23478 1.5 1.98043 1.60536 1.79289 1.79289C1.60536 1.98043 1.5 2.23478 1.5 2.5V10.5C1.5 10.7652 1.60536 11.0196 1.79289 11.2071C1.98043 11.3946 2.23478 11.5 2.5 11.5ZM9.5 4H9.50533V4.00533H9.5V4ZM9.75 4C9.75 4.0663 9.72366 4.12989 9.67678 4.17678C9.62989 4.22366 9.5663 4.25 9.5 4.25C9.4337 4.25 9.37011 4.22366 9.32322 4.17678C9.27634 4.12989 9.25 4.0663 9.25 4C9.25 3.9337 9.27634 3.87011 9.32322 3.82322C9.37011 3.77634 9.4337 3.75 9.5 3.75C9.5663 3.75 9.62989 3.77634 9.67678 3.82322C9.72366 3.87011 9.75 3.9337 9.75 4Z"
                                            stroke="white"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          />
                                        </svg>
                                      </div>
                                      6
                                    </li> */}
                                  </ul>
                                  <div className="year flag-tag">{product.year}</div>
                                  </div>
                                {/* <ul className="change-heart flex">
                                  <li className="box-icon w-32">
                                    <a
                                      data-bs-toggle="offcanvas"
                                      data-bs-target="#offcanvasBottom"
                                      aria-controls="offcanvasBottom"
                                      className="icon"
                                    >
                                      <svg
                                        width={18}
                                        height={18}
                                        viewBox="0 0 18 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M5.25 16.5L1.5 12.75M1.5 12.75L5.25 9M1.5 12.75H12.75M12.75 1.5L16.5 5.25M16.5 5.25L12.75 9M16.5 5.25H5.25"
                                          stroke="CurrentColor"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </a>
                                  </li>
                                  <li className="box-icon w-32">
                                    <Link href={`/my-favorite`} className="icon">
                                      <svg
                                        width={18}
                                        height={16}
                                        viewBox="0 0 18 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M16.5 4.875C16.5 2.80417 14.7508 1.125 12.5933 1.125C10.9808 1.125 9.59583 2.06333 9 3.4025C8.40417 2.06333 7.01917 1.125 5.40583 1.125C3.25 1.125 1.5 2.80417 1.5 4.875C1.5 10.8917 9 14.875 9 14.875C9 14.875 16.5 10.8917 16.5 4.875Z"
                                          stroke="CurrentColor"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </li>
                                </ul> */}
                                <div 
                                  className="img-style overflow-hidden"
                                  style={{ height: '300px' }}
                                >
                                  <Image
                                    className="lazyload w-100 h-100 object-fit-cover"
                                    alt="image"
                                    src={`${product?.face_image}`}
                                    width={450}
                                    height={338}
                                  />
                                </div>
                              </div>
                              <div className="content">
                                <div className="text-address">
                                  {/* <p className="text-color-3 font">{product.type}</p> */}
                                </div>
                                <h5 className="link-style-1">
                                  <Link 
                                    href={`/listing-detail-v1/${product.id}`}
                                    style={{ color: '#058a26', fontWeight: 'bold' }}
                                  >
                                    {product.title}
                                  </Link>
                                </h5>
                                <div 
                                  className="icon-box flex flex-wrap"
                                  style={{ marginBottom: '10px' }}
                                >
                                  <div className="icons flex-three">
                                    <i className="icon-autodeal-km1" />
                                    { product?.mileage }
                                  </div>
                                  <div className="icons flex-three">
                                    <i className="icon-autodeal-diesel" />
                                    <span>{product.fuel}</span>
                                  </div>
                                  <div className="icons flex-three">
                                    <i className="icon-autodeal-automatic" />
                                    <span>{product.transmission}</span>
                                  </div>
                                </div>
                                <div className="money fs-22 fw-5 lh-4 text-color-3">
                                  {/* ${product.price.toLocaleString()} */}
                                  { currencyFormatter(product?.price) }
                                </div>
                                
                                <div 
                                  className="row gy-1 gy-md-3 pt-1"
                                >
                                  <div 
                                    className="col-md-12 d-flex img-fluid d-block mx-auto"
                                  >
                                    <BsGeoAltFill className='w-2 h-2 md:w-3 md:h-3 mt-1 text-danger' />
                                    {}
                                    <span 
                                      className="text-primary-700"
                                      style={{ color: '#11079e', fontWeight: 'bold', marginLeft: '1px' }}
                                    >
                                      { product?.state?.name ? product?.state?.name : product?.state } </span> - { product?.lga }
                                  </div>
                                </div> 

                                <div 
                                  className="days-box d-flex justify-content-center align-items-center"
                                  style={{ paddingTop: '1px', border: 'none' }}
                                >
                                  <Link
                                    href={`/listing-detail-v1/${product.id}`}
                                    className="view-car"
                                    style={{ fontSize: '12px' }}
                                  >
                                    See Details
                                  </Link>
                                </div>
                              </div>
                            </div>
                            
                        
                      )
                    }                    

                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>



      </div>
    </section>

                <div className="mt-5 border-2 border-light">
                    { 
                        !isLoading && isRefetching && (data?.data?.product_advert?.noOfPages > 0) && 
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

                <div className="mt-14">
                    { 
                        !isLoading && !isRefetching && (data?.data?.product_advert?.noOfPages > 0) && 
                                <Pagination onClick={(data) => {
                                          setCurrentPage(data)
                                          setTimeout(() => {
                                              refetch()   
                                          }, 1000)
                                      } 
                                  } 
                                  perPageNo={Number(perPage)} 
                                  currentPageNo={Number(currentPage)} 
                                  noOfPages={data?.data?.product_advert?.noOfPages} 
                                  hasNextPage={data?.data?.product_advert?.hasNextPage} 
                                  hasPreviousPage={data?.data?.product_advert?.hasPreviousPage} 
                              />    
                    }
                </div>


    </>
  );
}
