'use client'

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";
import { productDetail } from "@/actions/product.action";
import { useRouter } from "next/navigation";
import Slider3 from "@/components/carDetails/sliders/Slider3";
import Description from "@/components/carDetails/detailComponents/Description";
import currencyFormatter from "@/util/currency-formatter";
import kilometer from "@/util/kilometer";
import Overview from "@/components/carDetails/detailComponents/Overview";


 

const UseProductDetail = async (url) => 
{
    let endPoint = `/api/detail/`
    let ApiUrl = `${process.env.URL}${endPoint}${url}`
    return await fetch(ApiUrl).then((res) => res.json());
}


export default function UserProductDetail({ user, product }) 
{  
  const router = useRouter()

  console.log(user)
  console.log(product)

  const { data, isLoading, refetch, isRefetching } = useQuery({ queryKey: [`get-user-product-detail`, product], queryFn: () => UseProductDetail(product)})

  if(!isLoading)
  {
    console.log(data)
  }
  // <CarDetails4 
  //   carItem={data?.data?.product} 
  //   recommend={data?.data?.featured} 
  //   specification={data?.data?.specification_details} 
  // />

  return (
    <>
      {
        isLoading &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <ClipLoader color="#36d7b7" size={50} loading={true} /> 
         </div>
      }

      {
        !isLoading && <>          
          <div 
            className="container border px-3 pt-4 shadow"
            style={{ marginBottom: '40px' }}
          >
            <div 
              className="row pb-3"
            >
              <div 
                className="col-2 col-md-1 flex align-content-center"
              >
                <svg 
                  onClick={() => router.back()}
                  xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-circle-fill fs-2 cursor-pointer mt-1" viewBox="0 0 16 16">
                  <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"/>
                </svg>
              </div>
              <div 
                className="col-8 col-md-10"
              >
                <h2 
                  className="fw-bold" 
                  style={{ color: '#3d7bb1' }}
                >
                  { data?.data?.product?.title }
                </h2>
              </div>

              <div 
                className="col-2 col-md-1"
              >
                
              </div>

            </div>
          </div>

          <div 
            className="container"
          >
            <div 
              className="row g-3"
            >
              <div 
                className="col-12 col-md-6"
              >
                <Slider3 imageList={data?.data?.product?.images} />

                <div 
                  className="shadow border border-2 ps-3 pb-2 pt-2"
                >
                  <h3
                    style={{ color: '#3d7bb1', marginBottom: '-20px' }}
                  >
                    Product Description
                  </h3>
                  <Description description={data?.data?.product?.description} />

                </div>
              </div>

              <div 
                className="col-12 col-md-6 border align-self-start rounded-none"
              >
                <div 
                  className="row"
                >
                  <div className="col-lg-12 shadow p-3 mb-2">
                    <div className="heading-widget flex-one mb-20 flex-wrap">
                      
                      <div className="inner" style={{ marginBottom: '-60px' }}>
                        <div className="icon-box flex flex-wrap">
                          <div className="icons flex-three">
                            <i className="icon-autodeal-km1" />
                            {/* <span>{kilometer(carItem/1000)} kms</span> */}
                            <span className="ms-2">{kilometer(data?.data?.product?.mileage/1000)} </span>
                          </div>
                          <div className="icons flex-three">
                            <i className="icon-autodeal-diesel" />
                            <span>{data?.data?.product.fuelType}</span>
                          </div>
                          <div className="icons flex-three">
                            <i className="icon-autodeal-automatic" />
                            <span>{data?.data?.product.transmission}</span>
                          </div>
                          {/* <div className="icons flex-three">
                            <i className="icon-autodeal-owner" />
                            <span>1st owner</span>
                          </div> */}
                        </div>
                        <div className="money text-color-3 font">
                          {currencyFormatter(data?.data?.product?.price)}
                        </div>
                          {/* <div className="price-wrap flex">
                                <p className="fs-12 lh-16 text-color-2">
                                  Monthly installment payment:
                                  <span className="fs-14 fw-5 font">$4,000</span>
                                </p>
                                <p className="fs-12 lh-16">New car price: $100.000</p>
                              </div> */}
                      </div>

                      <ul className="action-icon style-1 flex flex-wrap">
                        <li>
                          <a href="#" className="icon">
                            <svg
                              width={16}
                              height={18}
                              viewBox="0 0 16 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M4.41276 8.18022C4.23116 7.85345 3.94619 7.59624 3.60259 7.44895C3.25898 7.30167 2.8762 7.27265 2.51432 7.36645C2.15244 7.46025 1.83196 7.67157 1.60317 7.96722C1.37438 8.26287 1.25024 8.62613 1.25024 8.99997C1.25024 9.37381 1.37438 9.73706 1.60317 10.0327C1.83196 10.3284 2.15244 10.5397 2.51432 10.6335C2.8762 10.7273 3.25898 10.6983 3.60259 10.551C3.94619 10.4037 4.23116 10.1465 4.41276 9.81972M4.41276 8.18022C4.54776 8.42322 4.62501 8.70222 4.62501 8.99997C4.62501 9.29772 4.54776 9.57747 4.41276 9.81972M4.41276 8.18022L11.5873 4.19472M4.41276 9.81972L11.5873 13.8052M11.5873 4.19472C11.6924 4.39282 11.8361 4.56797 12.0097 4.70991C12.1834 4.85186 12.3836 4.95776 12.5987 5.02143C12.8138 5.08509 13.0394 5.10523 13.2624 5.08069C13.4853 5.05614 13.7011 4.98739 13.8972 4.87846C14.0933 4.76953 14.2657 4.62261 14.4043 4.44628C14.5429 4.26995 14.645 4.06775 14.7046 3.85151C14.7641 3.63526 14.78 3.40931 14.7512 3.18686C14.7225 2.96442 14.6496 2.74994 14.537 2.55597C14.3151 2.17372 13.952 1.89382 13.5259 1.77643C13.0997 1.65904 12.6445 1.71352 12.2582 1.92818C11.8718 2.14284 11.585 2.50053 11.4596 2.92436C11.3341 3.34819 11.38 3.80433 11.5873 4.19472ZM11.5873 13.8052C11.4796 13.999 11.4112 14.2121 11.3859 14.4323C11.3606 14.6525 11.3789 14.8756 11.4398 15.0887C11.5007 15.3019 11.603 15.5009 11.7408 15.6746C11.8787 15.8482 12.0494 15.9929 12.2431 16.1006C12.4369 16.2082 12.65 16.2767 12.8702 16.302C13.0905 16.3273 13.3135 16.3089 13.5267 16.248C13.7398 16.1871 13.9389 16.0848 14.1125 15.947C14.2861 15.8092 14.4309 15.6385 14.5385 15.4447C14.7559 15.0534 14.809 14.5917 14.686 14.1612C14.563 13.7307 14.274 13.3668 13.8826 13.1493C13.4913 12.9319 13.0296 12.8789 12.5991 13.0019C12.1686 13.1249 11.8047 13.4139 11.5873 13.8052Z"
                                stroke="CurrentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                                </svg>
                          </a>
                        </li>
                        <li>
                          <a href="#" className="icon">
                            <svg
                              width={16}
                              height={14}
                              viewBox="0 0 16 14"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14.75 4.1875C14.75 2.32375 13.1758 0.8125 11.234 0.8125C9.78275 0.8125 8.53625 1.657 8 2.86225C7.46375 1.657 6.21725 0.8125 4.76525 0.8125C2.825 0.8125 1.25 2.32375 1.25 4.1875C1.25 9.6025 8 13.1875 8 13.1875C8 13.1875 14.75 9.6025 14.75 4.1875Z"
                                stroke="CurrentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </a>
                        </li>
                        <li>
                          <a href="#" className="icon">
                            <svg
                              width={16}
                              height={16}
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M4.625 14.75L1.25 11.375M1.25 11.375L4.625 8M1.25 11.375H11.375M11.375 1.25L14.75 4.625M14.75 4.625L11.375 8M14.75 4.625H4.625"
                                stroke="CurrentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  className="listing-description footer-col-block ps-1"
                  id="scrollspyHeading1"
                >
                  <div className="footer-heading-desktop">
                    <h4>Car overview</h4>
                  </div>
                  <div className="footer-heading-mobie listing-details-mobie">
                    <h2>Car overview</h2>
                  </div>
                  <Overview overview={data?.data?.product} />
                </div>                

                <h4 className="mt-2 mb-1">
                  Car Features
                </h4>
                <div 
                  className="container overflow-y-auto mb-2 py-2"
                  style={{ minHeight: '200px', maxHeight: '600px' }}
                >
                    {
                      data?.data?.specification_details && data?.data?.specification_details?.map((specification, index) => 
                      {
                        return (
                          <div 
                             className="row justify-content-between p-2 mb-1 rounded-2 shadow-sm" 
                             key={index}
                             style={{ backgroundColor: '#cee1f0', fontSize: '15px' }}
                          >
                            <div 
                              className="col"
                            >
                              {specification?.name}
                            </div>
                            <div 
                              className="col"
                            >
                              {specification?.value}
                            </div>
                          </div>
                        )
                      })
                    }
                                     
               </div>

              </div>

            </div>
          </div> 

          <div className="p-5"></div>         
        </>
      }


    </>
  );
}
