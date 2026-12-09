"use client"

import { useRouter } from "next/navigation"
import DOMPurify from "dompurify"
import { HiArrowLeft, HiHome, HiMiniPhoneArrowUpRight } from "react-icons/hi2"
import Image from 'next/image'
import { MdOutlineWhatsapp } from "react-icons/md"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { ClipLoader } from "react-spinners";
import { PuffLoader } from "react-spinners"
import { useEffect, useRef } from "react"
import currencyFormatter from "@/util/currency-formatter"
import { productDetail } from "@/actions/product.action"
import Category from "@/app/shared/Categories"
import Featured from "@/app/shared/Featured"
import CarDetails4 from "@/components/carDetails/CarDetails4"


export default function DisplayProduct({url, user}) 
{ 
  const { data, isLoading, refetch } = useQuery({ queryKey: [`get-product-detail`, url?.url], queryFn: () => productDetail(url)})
  // if(!isLoading)
  // {
  //   console.log(data?.data)
  // }

  return (
      
      <>  
      <section 
        className="flat-title mb-40 bg-light"
        style={{ paddingTop: '200px', paddingBottom: '20px' }}
      >
        
      </section>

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
          <section 
            className="flat-title border border-0"
            style={{ marginTop: '-40px', marginBottom: '3px' }}
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="title-inner style">
                    <div className="title-group fs-12">
                      <Link className="home fw-6 text-color-3" href={`/`}>
                        Home
                      </Link>
                      <span>Used cars for sale</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <CarDetails4 
            carItem={data?.data?.product} 
            recommend={data?.data?.featured} 
            specification={data?.data?.specification_details} 
            user={user}
          />
        </>
      }

        <div 
          className="p-5"
        >

        </div>
            
      </>
  )
}
