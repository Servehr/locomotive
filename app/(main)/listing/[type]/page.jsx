"use client"

import { useInfiniteQuery } from "@tanstack/react-query"
import { useRouter, useParams } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { useInView } from "react-intersection-observer"
import { PuffLoader } from "react-spinners"
import { HiArrowLeft, HiHome } from "react-icons/hi2"
import Link from "next/link"
import { CategoryProduct } from "@/actions/product.action"
import { BsGeoAltFill } from "react-icons/bs";
import kilometer from "@/util/kilometer"
import currencyFormatter from "@/util/currency-formatter"
import { ClipLoader } from "react-spinners";
import Image from "next/image";



export default function Category() 
{
  const params = useParams()
  const loadMoreRef = useRef(null)
  const router = useRouter()

  const { ref, inView } = useInView()
  const [currentPage] = useState(1)

  const {
    data,
    fetchNextPage,
    hasNextPage,
    hasPreviousPage,
    isFetchingNextPage,
    status,
    error,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['all-product', params?.type],
    queryFn: ({ pageParam }) => CategoryProduct(pageParam, params?.type),
    refetchOnMount: false,
    initialPageParam: 1,
    initialDataUpdatedAt: () => Date.now(),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = lastPage?.length ? (allPages?.length + 1) : undefined 
      return nextPage
    },
    getPreviousPageParam: (firstPage) => firstPage?.prevCursor,
    retry: 1,
    refetchOnWindowFocus: false,
    staleTime: 0 //1000*60*5
  })
  
  useEffect(() => 
  {
     fetchNextPage()
  }, [inView, hasNextPage, fetchNextPage])

  // Intersection Observer to trigger infinite scroll automatically
  useEffect(() => 
  {
    const observer = new IntersectionObserver(
     (entries) => 
     {
       if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) 
       {
         fetchNextPage();
       }
     },
     { threshold: 1.0 }
    );

    const currentRef = loadMoreRef.current;
     if (currentRef) 
     {
        observer.observe(currentRef);
     }

     return () => 
     {
       if (currentRef) {
          observer.unobserve(currentRef);
       }
     };
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    if (status === 'error') {
        return <div>Error: {error.message}</div>;
    }    


    return (
        <>
            <section className="tf-section"></section>
            <div className="p-3"></div>

            

            <section className="tf-section">
            <div className="container">
                <div className="row">

                <div 
                    className="border-bottom shadow pt-3 pb-4 mb-3"
                    style={{ marginTop: '-8px' }}
                >
                <div 
                    className="container mt-1"
                >
                    <div 
                    className="row gy-4 gy-md-5"
                    >
                    <div 
                        className="col-md-6 d-flex img-fluid d-block mx-auto"
                        style={{ height: '90x' }}
                    >
                        <Image
                        className="img-item lazyload"
                        alt=""
                        src={`/assets/images/car-banner.png`}
                        width={3840}
                        height={1720}
                        />
                    </div>

                    <div 
                        className="col-md-6 d-flex img-fluid d-block mx-auto"
                        style={{ height: '90x' }}
                    >
                        <Image
                        className="img-item lazyload"
                        alt=""
                        src={`/assets/images/car-bannerr.png`}
                        width={3840}
                        height={1720}
                        />
                    </div>

                    </div>
                </div>
                </div>

                <div 
                    className="d-flex justify-content-between mb-2 cursor-pointer"
                    style={{ marginTop: '-5px' }}
                >
                    <div
                       onClick={() => router.back()}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-circle-fill fs-2" viewBox="0 0 16 16">
                        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"/>
                      </svg>
                    </div>
                    <div 
                        className="text-danger px-5"
                    >
                        {/* <p className="fs-6">Rent A Car</p> */}
                    </div>
                </div>
                                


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
                                !isLoading && data?.pages && data?.pages?.length > 0 && 
                                data?.pages?.map((products) => 

                                products && products.length > 0 ? (
                                products?.map((product, index) => {
                                    return (
                                    <div 
                                      key={index}
                                      className="box-car-list onHover"
                                      onClick={() => 
                                       {
                                         router.push(`/product-detail/${product?.slug}`)
                                       }
                                    }
                                    >  
                                    <div className="image-group relative">
                                        <div className="top flex-two">
                                        <ul className="d-flex gap-8">
                                            <li 
                                            className="flag-tag success"
                                            style={{ backgroundColor: 'green' }}
                                            >
                                            {product?.condition?.name}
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
                                            {/* <span>{product.km.toLocaleString()} kms</span> */}
                                            {/* { (product?.mileage != '0km') && product?.mileage } */}
                                            {/* { product?.mileage/1000 } */}
                                            { kilometer(product?.mileage/1000) }
                                        </div>
                                        <div className="icons flex-three">
                                            <i className="icon-autodeal-diesel" />
                                            <span>{product.fuel?.name}</span>
                                        </div>
                                        <div className="icons flex-three">
                                            <i className="icon-autodeal-automatic" />
                                            <span>{product.transmission?.name}</span>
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
                                            { product?.state?.name ? product?.state?.name : product?.state } </span> 
                                            - {`${(typeof product?.lga === "string" ? product.lga : product?.lga?.name) ?? ""}`}
                                        </div>
                                        </div> 

                                        <div 
                                           className="days-box flex justify-space align-center"
                                           style={{ paddingTop: '2px' }}
                                        >
                                        <div className="img-author">
                                            <Image
                                            className="lazyload"
                                            alt="image"
                                            src={`${product?.user?.passport}`}
                                            width={57}
                                            height={57}
                                            />
                                            <span className="font text-color-2 fw-5">
                                            {/* {product.authorName} */}
                                            </span>
                                        </div>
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
                                })
                                ) : (
                                <>
                                { 
                                    !Array.isArray(products) && 
                                    <div 
                                        className="col-span-12 h-[20px] flex justify-center items-center" style={{ marginTop: '100px', paddingTop: '0px' }}
                                    >
                                        {/* <HiArrowPath 
                                            color='green'
                                            size={100}
                                            className='p-3 rounded-lg cursor-pointer mt-32 mb-12'
                                            onClick={
                                            () => {
                                            onClick()
                                            refetch()
                                            }
                                            } 
                                        /> */}
                                            Try
                                        </div>
                                    }
                                    </>
                                )
                                // }
                            )
                            }                    

                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                </div>



                {
                <div 
                    ref={loadMoreRef} className="flex justify-center p-4 text-gray-500" style={{ marginTop: '100px', paddingTop: '0px' }}
                >
                    { !isLoading && (hasPreviousPage === false) && hasNextPage && <ClipLoader color="#36d7b7" size={50} loading={true} />  }
                    { !isLoading && !hasNextPage && "No More Product"  }

                    {/* { hasNextPage && <PuffLoader className='w-12 h-12' />  } */}
                    {/* { isLoading && "Loading ..."  } */}
                    {/* { !isLoading && !hasNextPage && "No More Product"  } */}

                    {/* { !isLoading && "Is Loading"  }
                    { isLoading && "Is Not Loading"  }
                    { !isRefetching && "Is Not Refetching"  }
                    { isRefetching && "Is Refetching"  } */}
                        
                </div>
            }
            

            </div>
            </section>
        </>
  )
}
