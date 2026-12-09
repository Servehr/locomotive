"use client"

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from 'next/navigation'
import { fetchDealers } from "@/actions/dealer.action";
import Pagination from "@/util/Pagination";



export default function Dealerz() 
{
  const [currentPage, setCurrentPage] = useState(1)  
  const [perPage] = useState(50)  
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const { data, isLoading, isRefetching, refetch } = useQuery(
                                                      { queryKey: [`dealars-listing-${currentPage}-${perPage}`, searchQuery, currentPage, perPage], 
                                                        queryFn: () => fetchDealers(searchQuery, Number(currentPage), Number(perPage)),
                                                        refetchOnWindowFocus: true,
                                                        refetchOnMount: true, 
                                                        gcTime: 0, staleTime: 0  
                                                      })
  if(!isLoading)
  {
    //  console.log(data)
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
  
  return (
    <>
        
      <div 
        className="container my-5"
      >
        <div 
          className="row justify-content-left gy-5"
        >    

          {
             !isLoading && (data?.data?.dealer?.dealers?.length > 0) 
               && data?.data?.dealer?.dealers?.map((dealer, index) => {
                return ( 

                  <div 
                    key={index}
                    className="col-6 col-md-4 col-lg-3"
                  >
                    <div 
                      className="card h-100 shadow-sm text-center p-3"
                    >
                      <div 
                        className="d-flex justify-content-center mt-3"
                      >
                        <img 
                          src={dealer?.passport} 
                          className="rounded-circle img-fluid border border-3 border-light shadow" 
                          alt={dealer?.passport} 
                          style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                        />
                      </div>
                        
                      <div 
                        className="card-body d-flex flex-column"
                      >
                        <h5 
                          className="card-title fw-bold"
                        >
                          { dealer?.dealers ? dealer?.dealers?.company_name : dealer?.affiliate?.company_name }
                        </h5>
                        <p 
                          className="card-text text-secondary mb-2"
                        >
                          { dealer?.dealers ? dealer?.dealers?.company_address : dealer?.affiliate?.company_address }
                        </p>
                        
                        <div 
                          className="mt-auto"
                        >
                          <a 
                            className="btn btn-white border border-success w-100 rounded"
                            onClick={
                              () => {
                                router.push(`/dealer-listing/${dealer?.id}`)
                              }
                            }
                          >
                            See Listing - { dealer?.products_count }
                          </a>
                        </div>
                      </div>
                      
                    </div>
                  </div>

                )
            })
          }
          
        </div>
      </div>


                <div className="mt-5 border-2 border-light">
                    { 
                        !isLoading && isRefetching && (data?.data?.dealer?.noOfPages > 0) && 
                                <Pagination onClick={(data) => {
                                          setCurrentPage(data)
                                          setTimeout(() => {
                                              refetch()   
                                          }, 1000)
                                      } 
                                  } 
                                  perPageNo={perPage} 
                                  currentPageNo={currentPage} 
                                  noOfPages={data?.data?.dealer?.noOfPages} 
                                  hasNextPage={data?.data?.dealer?.hasNextPage} 
                                  hasPreviousPage={data?.data?.dealer?.hasPreviousPage} 
                              />    
                    }
                </div>

                <div className="mt-14">
                    { 
                        !isLoading && !isRefetching && (data?.data?.dealer?.noOfPages > 0) && 
                                <Pagination onClick={(data) => {
                                          setCurrentPage(data)
                                          setTimeout(() => {
                                              refetch()   
                                          }, 1000)
                                      } 
                                  } 
                                  perPageNo={Number(perPage)} 
                                  currentPageNo={Number(currentPage)} 
                                  noOfPages={data?.data?.dealer?.noOfPages} 
                                  hasNextPage={data?.data?.dealer?.hasNextPage} 
                                  hasPreviousPage={data?.data?.dealer?.hasPreviousPage} 
                              />    
                    }
                </div>

                <div 
                  className="py-20 mt-5 border-2"
                >
                  
                </div>



    </>
  );
}
