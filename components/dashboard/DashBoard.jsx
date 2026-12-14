'use client'

import React from "react";
import DashboardChart from "./DashboardChart";
import Link from "next/link";
import Image from "next/image";
import DropdownSelect from "../common/DropDownSelect";
import { cars } from "@/data/cars";
import Pagination2 from "../common/Pagination2";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";
import { redirect } from "next/navigation";


 

const Dashboard = async (user) => 
{
   let ApiUrl = `/api/students/dashboard`
   const result = await fetch(`${process.env.URL}${ApiUrl}`, {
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


export default function DashBoard({ user }) 
{  
  const { data, isLoading, refetch, isRefetching } = useQuery({ queryKey: [`market`, user], queryFn: () => Dashboard(user), refetchOnWindowFocus: true, refetchOnMount: true, gcTime: 0, staleTime: 0 })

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
          !isLoading &&
        
          <div 
            className="container"
          >
            <div className="row px-3 pt-5" style={{ marginBottom: '0px' }}>
              <h1 className="admin-title ps-4">Dashboard</h1>
            </div>
            <div 
              className="row"
            >
              <div 
                className="col-md-12"
              >
                <div 
                  className="content-area"
                >
                  
                  <main id="main" 
                    className="main-content"
                  >
                    <div 
                      className="tfcl-dashboard"
                    >
                      <div 
                        className="tfcl-dashboard-overview"
                      >
                        <div 
                          className="row"
                        >
                          {
                            !isLoading && data?.map((dashboard, index) => {
                              return (
                                <div 
                                  className="col-sm-6 col-xl-3" 
                                  key={index}
                                >
                                  <a 
                                    className="tfcl-card" href="#"
                                  >
                                    <div 
                                      className="card-body border"
                                      style={{ backgroundColor: '#e3e7f8' }}
                                    >
                                      <div 
                                        className="tfcl-icon-overview"
                                      >
                                        <Image
                                          alt="icon"
                                          src="/assets/images/dashboard/overview1.svg"
                                          width={36}
                                          height={36}
                                        />
                                      </div>
                                      
                                      <div 
                                        className="content-overview"
                                      >
                                        <h5>{dashboard.title}</h5>
                                        <div 
                                          className="tfcl-dashboard-title"
                                        >
                                          <div 
                                            className="listing-text d-flex"
                                          >
                                            <b></b>
                                            <div 
                                              className="per"
                                            >
                                              {dashboard.figures}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    
                                  </a>
                                </div>   
                              )
                            })
                          }
                        </div>
                      </div>
                    </div>
                  </main>
          
                </div>
              </div>
            </div>
          </div>
        }
    </>
  );
}
