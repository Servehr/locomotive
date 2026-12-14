'use client'

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";
import { Table } from "@/components/Table";
import { Show } from "@/util/Show";
import Pagination from "@/util/Pagination";


 

const Messages = async (user) => 
{
   let ApiUrl = `/api/contact`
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


export default function InboxMail({ user }) 
{  
  
  const pages = [50, 100, 200, 350, 500, 1000]
  const [currentPage, setCurrentPage] = useState(1)  
  const [perPage, setPerPage] = useState(pages[0])  
  const [searchQuery, setSearchQuery] = useState("")

  const { data, isLoading, refetch, isRefetching } = useQuery({ queryKey: [`all-contact`, user], queryFn: () => Messages(user), refetchOnWindowFocus: true, refetchOnMount: true, gcTime: 0, staleTime: 0 })
 
  const contacts = useMemo(
    () => [
      {
        header: 'Firstname',
        cell: (row) => (<Show display={row.renderValue()} />),
        accessorKey: 'firstname',
        size: 60, // Custom width in px
        minSize: 40,
        maxSize: 75,
      },
      {
        header: 'Surname',
        cell: (row) => (<Show display={row.renderValue()} />),
        accessorKey: 'surname',
        size: 60, // Custom width in px
        minSize: 40,
        maxSize: 75,
      },
      {
        header: 'Phone',
        cell: (row) => (<Show display={row.renderValue()} />),
        accessorKey: 'phone',
        size: 60, // Custom width in px
        minSize: 40,
        maxSize: 75,
      },
      {
        header: 'Email',
        cell: (row) => (<Show display={row.renderValue()} />),
        accessorKey: 'email',
        size: 60, // Custom width in px
        minSize: 40,
        maxSize: 75,
      },
      {
        header: 'Message',
        cell: (row) => (<Show display={row.renderValue()} />),
        accessorKey: 'message',
        size: 1800, // Custom width in px
        minSize: 150,
        maxSize: 600,
      }
   ],[])  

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
            <div className="row pt-3" style={{ marginBottom: '10px' }}>
              <h4 className="admin-title ps-4">Messages</h4>
            </div>

            <div 
              className="row"
            >
              {
                !isLoading && (data?.data?.length > 0) && 
                  <div 
                    className="mb-3 mt-1 mx-auto pb-8 rounded-none overflow-x-scroll overflow-y-hidden"
                  >                              
                    <Table
                      data={data?.data} 
                      columns={contacts} 
                      showNavigation={false} 
                      searchPlaceHolder='search for employees ...' 
                      path='students' 
                      from='students' 
                      pageNos={pages}
                      onClick={(no) => {
                       setPerPage(no)
                      }}
                    />                       
                  </div>
              } 
            </div>
          </div>
        }


         <div className="p-2"></div>

         <div 
           className="row"
         >
            { 
              !isLoading && !isRefetching && (data?.data?.length > 0) && 
                <Pagination onClick={(data) => {
                    setCurrentPage(data)
                    setTimeout(() => {
                      refetch()   
                    }, 1000)
                  } 
                } 
                perPageNo={perPage} 
                currentPageNo={currentPage} 
                noOfPages={data?.data?.noOfPages} 
                hasNextPage={data?.data?.hasNextPage} 
                hasPreviousPage={data?.data?.hasPreviousPage} 
                />    
            }
            { 
              !isLoading && isRefetching && (data?.data?.length > 0) && 
                <Pagination onClick={(data) => {
                    setCurrentPage(data)
                      setTimeout(() => {
                      refetch()   
                    }, 1000)
                  } 
                } 
                perPageNo={perPage} 
                currentPageNo={currentPage} 
                noOfPages={data?.data?.noOfPages} 
                hasNextPage={data?.data?.hasNextPage} 
                hasPreviousPage={data?.data?.hasPreviousPage} 
                />    
            }
         </div>

         <div className="p-5"></div>


    </>
  );
}
