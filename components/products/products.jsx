"use client";

import { useEffect, useRef, useState } from "react";
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from "react-intersection-observer";
// import { fetchPosts } from "@/app/actions/fetch-posts";
import { useRouter } from 'next/navigation'
import Link from "next/link";
import Image from "next/image";
import currencyFormatter from "@/util/currency-formatter";
import { BsGeoAltFill } from "react-icons/bs";
import kilometer from "@/util/kilometer";
import { getAllProductOnShelf } from "@/actions/product.action";
import { ClipLoader } from "react-spinners";
import './product.css'
import WishList from "../WishList";
import { USAGE_PATH } from "@/constant/Path";
import { unstable_noStore as noStore } from 'next/cache';


// export const dynamic = "force-dynamic";

const getAllProducs = async (currentPage) => 
{
  noStore();
  const perPage = 20
  let ApiUrl = `${process.env.URL}/api/active/${currentPage}/${perPage}`
  //   return await fetch(ApiUrl).then((res) => res.json())  

  return await fetch(`${ApiUrl}`, 
  {
    // next: { revalidate: 60 }, // Revalidate every 60 seconds
    cache: 'no-store'
  }).then((res) => res.json());
}



export default function Products({ firstSetOfProduct }) 
{
  const router = useRouter()
  const loadMoreRef = useRef(null)
  const [page] = useState(2)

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
    queryKey: ['all-product'],
    queryFn: ({ pageParam }) => getAllProducs(pageParam),
    refetchOnMount: false,
    initialPageParam: 2,
    // initialData must match the { pages, pageParams } structure
    initialData: firstSetOfProduct
      ? {
          pages: [firstSetOfProduct],
          pageParams: [1],
        }
      : undefined,
    // Optional timestamp for when the initialData was created
    initialDataUpdatedAt: () => Date.now(),
    // getNextPageParam: (lastPage, allPages) => {
    //   // Return the next page number or undefined if there are no more pages
    //   return lastPage.hasMore ? allPages.length + 1 : undefined;
    // },
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = lastPage?.length ? (allPages?.length + 1) : undefined 
      return nextPage
    },
    getPreviousPageParam: (firstPage) => firstPage?.prevCursor,
    retry: 1,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    staleTime: 0 //1000*60*5
  })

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

  if(!isLoading)
  {
    console.log(data)
  }

  return (

    <section className="tf-section">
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
                        !isLoading && data?.pages && data?.pages?.length > 0 && 
                        data?.pages?.map((products) => 

                        products && products.length > 0 ? (
                          products?.map((product, index) => {
                            return (
                            <div 
                              key={index}
                              className="box-car-list onHover around cursor-pointer"
                            >  
                              <div className="image-group relative">
                                <div className="top flex-two" style={{ flexDirection: "row" }}>
                                  {/* <i
                                    className="icon-autodeal-favorite fs-18 whishList" 
                                    style={{ zIndex: 99999999 }}
                                  /> */}

                                  <ul className="d-flex gap-5 gap-md-8">
                                    <li 
                                      className="flag-tag success"
                                      style={{ backgroundColor: '#27973f' }}
                                    >
                                      {product?.condition?.name ? product?.condition?.name : product?.condition}
                                    </li>
                                  </ul>
                                  <div className="year flag-tag">{product?.year}</div>
                                  </div>

                                <div 
                                  className="img-style position-relative overflow-hidden d-flex justify-content-center align-items-center"
                                  style={{ maxHeight: '270px' }}
                                  onClick={() => 
                                   {
                                     router.push(`/product-detail/${product?.slug}`)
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
                                  
                                  {/* <div className="border border-2 p-4"> */}
                                    <Image
                                      className="lazyload object-fit-cover position-absolute top-50 start-50 translate-middle pe-none"
                                      alt="image"
                                      src={`${USAGE_PATH.WATER_MARK}${product?.water_mark}`}
                                      width={38}
                                      height={38}
                                      style={{ width: '85px', zIndex: 1 }}
                                    />
                                  {/* </div> */}
                                </div>
                                
                              </div>
                              <div className="content">
                                <div className="text-address">
                                  {/* <p className="text-color-3 font">{product.type}</p> */}
                                </div>
                                <h5 className="link-style-1">
                                  <Link 
                                    href={`/listing-detail-v1/${product?.id}`}
                                    style={{ color: '#27973f', fontWeight: 'bold', fontSize: '16px' }}
                                  >
                                    {product?.title}
                                  </Link>
                                </h5>
                                

                                <WishList 
                                  productId={product?.tb_id} 
                                  data={data} 
                                  onClick={() => 
                                   {
                                     refetch()
                                     refetchs()
                                   }
                                  }
                                  token={'token'}
                                />


                                <div 
                                  className="icon-box flex flex-wrap"
                                  style={{ marginBottom: '10px' }}
                                >
                                  <div className="icons flex-three">
                                    <i className="icon-autodeal-km1" />
                                    {/* <span>{product.km.toLocaleString()} kms</span> */}
                                    {/* { (product?.mileage != '0km') && product?.mileage } */}
                                    {/* { product?.mileage/1000 } */}
                                    {/* { kilometer(product?.mileage/1000) } */}
                                    { product?.mileage }
                                  </div>
                                  <div className="icons flex-three">
                                    <i className="icon-autodeal-diesel" />
                                    <span>{product?.fuel?.name ? product?.fule?.name : product?.fuel}</span>
                                  </div>
                                  <div className="icons flex-three">
                                    <i className="icon-autodeal-automatic" />
                                    <span>{product?.transmission?.name ? product?.transmission?.name : product?.transmission }</span>
                                  </div>
                                </div>
                                <div className="money fs-18 fw-6 lh-4"
                                  style={{ color: '#2b58da', fontWeight: 'normal' }}
                                >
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
                                      className="text-primary-700 me-1"
                                      style={{ color: '#f34343', marginLeft: '1px', fontSize: '12px' }}
                                    >
                                      { product?.state?.name ? product?.state?.name : product?.state } 
                                    </span> 
                                    -                                    
                                    <span
                                      className="ms-1"
                                      // style={{ color: '#f34343' }} 2b58da
                                      style={{ color: '#f34343' }}
                                    >
                                      {/* {`${(product?.lga?.name === "Not specified" ? product?.lga : product?.lga?.name  )}`} */}
                                      {/* { product?.lga } */}
                                      {`${(product?.lga?.name ? product?.lga?.name : product?.lga )}`}
                                    </span>
                                  </div>
                                </div> 

                                <div 
                                  className="days-box flex justify-space align-center"
                                  style={{ paddingTop: '1px' }}
                                >
                                  <div 
                                    className="img-author bottom-0 left-5"
                                  >
                                    <Image
                                      className="lazyload"
                                      alt="image"
                                      src={`${product?.passport}`}
                                      width={57}
                                      height={57}
                                    />
                                    <span className="font text-color-2 fw-5">
                                      {/* {product.authorName} */}
                                    </span>
                                  </div>
                                  <Link
                                    href={`/product-detail/${product?.slug}`}
                                    className="view-car  bottom-0 right-5"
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

  );
}
