"use client"

import { useEffect, useState } from "react";

export default function Pagination({onClick, perPageNo, currentPageNo, noOfPages, hasNextPage, hasPreviousPage})
{
   const [currentPage, setCurrentPage] = useState(currentPageNo)  
   const [perPage] = useState(perPageNo)  
   const [pages] = useState(noOfPages)    
    
   const fetchRoles = async (theCurrentPage, thePerPage) => 
   {
     setCurrentPage(theCurrentPage)
     onClick(theCurrentPage)
   }

   useEffect(() =>
   {
      
   }, [])
    
   let decrease = [];
   let increase = [];
    
   const showOnlySomeLinks = 2
  
   for (let index = 1; index <= showOnlySomeLinks; index++) 
   {
     if((currentPage-index) >= 1)
     {
       decrease.push(currentPage-index) 
     }
   }
  
   for (let index = 1; index <= showOnlySomeLinks; index++) 
   {
     if((currentPage+index) > currentPage)
     {
       increase.push(currentPage+index) 
     }
   }
  
   const sorting = decrease.reverse()
   const before= sorting.map((num, index) => 
   {
     if(num !== currentPage && currentPage >= 1)
     {
       return <button key={index} className="rounded-circle bg-success px-3 py-2 text-white border border-2 border-secondary" onClick={() => fetchRoles(num, perPage)}>{(num)}</button> 
     }
   })
  
   const after= increase.map((num, index) => 
   {
     if(num != currentPage && currentPage >= 1)
     {
       if(Number(pages) >= num)
       {
         return <button key={index} className="rounded-circle bg-success px-3 py-2 text-white border border-2 border-secondary" onClick={() => fetchRoles(num, perPage)}>{(num)}</button> 
       }
     }
   })
    
   return (
                <nav 
                    className="container items-center mb-2 flex justify-center space-x-1 -mt-14 py-4 px-2 gap-2" 
                    aria-label="Pagination"
                > 
                    { 
                        hasPreviousPage && 
                            <button 
                                onClick={() => fetchRoles(Number(currentPage)-1, Number(perPage))} 
                                className="rounded-circle bg-primary px-3 py-2 text-black border border-2 border-secondary" 
                                disabled={!hasPreviousPage}
                            >
                            
                                <span className="sr-only">Previous</span>
                                <svg className="mt-1 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd">
                                    </path>
                                </svg>
                            </button>
                    }
                    { 
                        before
                    }
                    {
                        <div className="rounded-circle bg-white px-3 py-2 text-black border border-2 border-secondary">{Number(currentPage)} </div> 
                    }
                    { 
                        after
                    }
                    
                    {
                        hasNextPage &&
                            <button 
                                onClick={() => fetchRoles(Number(currentPage)+1, Number(perPage))} 
                                className="rounded-circle bg-primary px-3 py-2 text-black border border-2 border-secondary"  
                                disabled={!hasNextPage}
                            >
                                <span className="sr-only">Next</span>
                                <svg className="mt-1 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd">
                                </path>
                                </svg>
                            </button>
                    }
                </nav>
  )

}