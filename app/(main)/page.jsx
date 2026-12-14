"use client";

import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Banner from "@/components/common/Banner";
import Blogs from "@/components/common/Blogs";
import Brands from "@/components/common/Brands";
import CarBrands from "@/components/homes/home-1/CarBrands";
import CarReview from "@/components/common/CarReview";
import Cars from "@/components/common/Cars";
import Cars2 from "@/components/homes/home-1/Cars2";
import Categories from "@/components/homes/home-1/Categories";
import Filter from "@/components/homes/home-1/Filter";
import Hero from "@/components/homes/home-1/Hero";
import LoanCalculator from "@/components/homes/home-1/LoanCalculator";
import Process from "@/components/homes/home-1/Process";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useQuery } from '@tanstack/react-query';
// import BASE_URL from './constant/Path'
import { BASE_URL } from "../../constant/Path";
import { fetchProducts } from "@/actions/home.action";
import Product from "@/components/product/product";
import Products from "@/components/products/products";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import './index.css';


// export const metadata = {
//   title:
//     "Home 01 || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
//   description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
// };

async function Landing()
{
    let endPoint = '/api/landing'
    let ApiUrl = `${process.env.URL}${endPoint}`
    try 
    {
        let response = await fetch(ApiUrl)
        if(!response.ok)
        {
            throw new Error(`HTTP Error! status: ${response.status}`)
        }            
        const products = await response.json()
        return products

    } catch (error) {
        return error   
    }
}


export default function Home() 
{

  const router = useRouter()

  const { isFetching, refetch, isLoading, isRefetching, ...data } =  useQuery({queryKey: ['all-products'], queryFn: () => Landing(), refetchOnWindowFocus: true});

  useEffect(() => 
  {
    window.scrollTo(
    {
      top: 0,
      behavior: 'smooth'
    }
   )
  }, [])


  return (
    <>


      {
         isLoading && 
            <div 
              className="d-flex justify-content-center align-items-center vh-100 fixed-top" 
              id="loading-overlay" 
              style={{ zIndex: 2000, backgroundColor: '#27973f' }}
            >
              <div 
                className="spinner-border" 
                role="status" 
                style={{ width: '3rem', height: '3rem', color: 'white' }}
              >
              </div>
            </div>
      }      

      {/* <!-- Parent container with clearfix to contain the floats --> */}
      {

          !isLoading && <>

            {/* <div 
              className="-fixed"
            >
              <Header1 />
            </div> */}
                
            <Hero />

            <div 
              className="container-fluid pt-4"
              style={{ backgroundColor: '#eaeff0 ' }}
            >
              <section 
                className="container mb-2 mb-sm-2 mb-md-3"
              >
                <div 
                  className="row row-cols-3 row-cols-md-6 row-cols-xl-6 d-none d-md-flex flex-md-row flex justify-content-between align-items-center gap-3 gap-sm-0 gap-md-0 pt-0 py-md-3 flex justify-start"
                >
                  {
                    data?.data?.category?.map((category) => {            
                      return (
                          <div 
                            onClick={
                              () => {
                                router.push(`/listing/${category?.hash}`)
                              }
                            }
                            key={ category+Math.random() }
                            className="mb-2"
                            style={{ width: 'fit-content', padding: '0px;' }}
                            // onClick={
                            //   () => {
                            //     router.push(`/listing/${category?.hash}`)
                            //   }
                            // }
                          >
                            <div 
                              className="card text-center shadow rounded-3 onCardHover" 
                              style={{ minWidth: '6.5rem', padding: '0px' }}
                            >
                              <div 
                                className="card-icon position-absolute start-50 translate-middle text-light rounded-circle p-2 bg-white"
                              >
                                <img src={`${category.mobile}`} width={26} height={26} className="card-img-top" alt="..." style={{ width: '32px' }} />
                              </div>
                              <div 
                                className="card-body text-nowrap"
                                style={{ paddingTop: '10px', paddingBottom: '5px' }}
                              >
                                <h5 className="card-title pt-2" style={{ fontSize: '14px' }}>{category?.name}</h5>
                              </div>

                            </div>
                          </div>
                      )
                      
                    })
                  }
                </div>

                <div 
                  className="row row-cols-3 row-cols-md-6 row-cols-xl-6 d-block d-md-none d-lg-none flex justify-content-center align-items-center gap-5 mt-2 pt-3"
                >
                  {
                    data?.data?.category?.map((category) => {            
                      return (
                          <Link 
                            href={`/listing/${category?.hash}`}
                            key={ category+Math.random() }
                            className="mb-4"
                            // onClick={
                            //   () => {
                            //     router.push(`/listing/${category?.hash}`)
                            //   }
                            // }
                          >
                            <div 
                              className="card text-center shadow rounded-3 onCardHover"
                              style={{ width: '8rem' }}
                            >
                              <div 
                                className="card-icon position-absolute start-50 translate-middle text-light rounded-circle p-2 bg-white"
                              >
                                <img src={`${category.mobile}`} width={14} height={14} className="card-img-top" alt="..." />
                              </div>
                              {/* <div 
                                // className="card-body text-wrap flex text-center"
                                // className="card-body text-nowrap text-break text-center flex justify-content-center align-text-center align-items-center"
                                className="card-body text-nowrap text-break flex justify-content-center align-items-center  text-truncate"
                                style={{ paddingTop: '10px', paddingBottom: '5px', width: 'fit-content' }}
                              >
                                <h5 className="card-title pt-2" style={{ fontSize: '13px' }}>{category?.name}</h5>
                              </div> */}

                              <div 
                                className="card-body text-nowrap"
                                style={{ paddingTop: '10px', paddingBottom: '2px' }}
                              >
                                <h5 className="card-title pt-2 text-truncate" style={{ fontSize: '13px' }}>{category?.name}</h5>
                              </div>

                            </div>
                          </Link>
                      )
                      
                    })
                  }
                </div>




              </section>
            </div>

            <div 
              className="border-bottom shadow pt-3 pb-4"
              style={{ marginTop: '-16px' }}
            >
              <div 
                className="container mt-1"
              >
                <div 
                  className="row gy-4 gy-md-5"
                >
                  <div 
                    className="col-md-6 d-flex img-fluid d-block mx-auto"
                    style={{ height: '140x' }}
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
                    style={{ height: '140x' }}
                  >
                    <Image
                      className="img-item lazyload"
                      alt=""
                      src={`/assets/images/Buy-Car-Sell-Car.jpg`}
                      width={3840}
                      height={1720}
                    />
                  </div>

                </div>
              </div>
            </div>        

            {/* { data?.data?.products && data?.data?.products?.length > 0 && <Product firstSetOfProduct={data?.data?.products} /> } */}

            { data?.data?.products && data?.data?.products?.length > 0 && <Products firstSetOfProduct={data?.data?.products} /> }

          </>

      }

    </>
  );
}
