"use client"

import React, { useEffect, useMemo, useState } from "react";
import "/public/assets/scss/app.scss";
import { useQuery } from "@tanstack/react-query";
import { Show } from "@/util/Show";
import { HiPhotograph } from "react-icons/hi";
import { Icons } from "@/util/Icons";
import { ClipLoader } from "react-spinners";
import { Table } from "@/components/Table";
import Image from "next/image";
import { BsHighlighter, BsTrash3Fill } from "react-icons/bs";
import { FiEdit } from "react-icons/fi";
import { DeleteAdvertSlider } from "./DeleteAdvertSlider";
import { AddSlideModal } from "./AddSlideModal";
import { EditSlideModal } from "./EditSlideModal";
import { ViewImageSlide } from "./ViewImageSlide";
import Pagination from "@/util/Pagination";


const AdverSlides = async (currentPage, perPage, searchQuery, user) => 
{
    let theQuery = searchQuery.trim()
    let ApiUrl = (theQuery.length === 0) ? `/api/market-place/advert-slides/${currentPage}/${perPage}` :  `/api/market-place/advert-slides/${currentPage}/${perPage}/${theQuery}`
    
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
    const sliders = await result.json()
    return sliders;     
}


export default function AdvertSlider({ user }) 
{
    const pages = [8, 50, 100, 200, 350, 500, 1000]
    const [currentPage, setCurrentPage] = useState(1)  
    const [perPage, setPerPage] = useState(pages[0])  
    const [searchQuery, setSearchQuery] = useState("")

    const { data, isLoading, refetch, isRefetching } = useQuery({ queryKey: [`get-all-slider`, currentPage, perPage, searchQuery, user], queryFn: () => AdverSlides(currentPage, perPage, searchQuery, user)})

    const [open] = useState(false)
    const [showModal] = useState(false)
    const [employeeId] = useState('')
    const [isItThis] = useState('')  
    const [openModal] = useState(false)  
        
    const [userData, setUserData] = useState(-1)
    const [openSlide, setOpenSlide] = useState(false)
    
    const [showingStates, setShowStates] = useState(false)
    const [refresh, setRefresh] = useState(false)
    const [openImagePreview, setOpenImagePreview] = useState(false)

     
    const [theImage, setTheImage] = useState(null)
    
    const [openEditImage, setOpenEditImage] = useState(false)
    const [editImage, setEditImage] = useState(null)
    
    const [openDeleteImage, setOpenDeleteImage] = useState(false)
    const [deleteImage, setDeleteImage] = useState(null)

    
    const displayByPageNo = (page) => 
    {   
       setPerPage(Number(page)) 
       setCurrentPage(1) 
       setTimeout(() => 
       {          
          refetch()
       }, 2000)        
    }
    
    const tellThePost = (e) => 
    {        
       setSearchQuery(e.target.value)
    //    setPerPage(Number(page)) 
    //    setCurrentPage(1) 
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
    
    useEffect(() => 
    {
      setRefresh(false)
    }, [open, showModal, employeeId, isItThis, openModal, showingStates, refresh])
      
    const refetcch = () => 
    {
      refetch()
    }
            
    useEffect(() => 
    {
      refetcch()
    }, [perPage, searchQuery])
    
    const ShowStates = (page) => 
    {
      console.log(page)
      setShowStates(true)
    }
    
    const ImagePreview = (x, data) => 
    {
      setTheImage(data)
      setOpenImagePreview(x)
    }
    
    const EditSlider = (x, data) => 
    {
      setEditImage(data)
      setOpenEditImage(x)
    }
    
    const DeleteSlider = (x, data) => 
    {
      setDeleteImage(data)
      setOpenDeleteImage(x)
    }

    const SLIDERS = useMemo(
      () => [            
        {
          header: 'Name',
          cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
          accessorKey: 'name',
        },            
        {
          header: 'Picture',
          cell: (row) => (<a href="#"><Image src={`${row.renderValue()}`} alt={`${row.renderValue()}`} width={65} height={65} className='rounded-full' /></a>),
          accessorKey: 'image_url',
          maxSize: 20
        },
        {
          header: 'Slide',
          cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
          accessorKey: 'slide',
        },
        {
          header: 'Status',
          cell: (row) => (<a href="#" onClick={() => ShowStates(row.cell.row.getValue)}><Show display={row.renderValue()} /></a>),
          accessorKey: 'status',
        },
        {
          header: 'Change Image',
          cell: (row) => (<a href="#" onClick={() => ImagePreview(true, row.renderValue())}><HiPhotograph className="fs-5 text-blue-500" /></a>),
          accessorKey: 'image',
          maxSize: 20
        },
        {
          header: '',
          cell: (row) => (<a href="#" onClick={() => EditSlider(true, row.renderValue())}><FiEdit color='blue' className="fs-6" /></a>),
          accessorKey: 'edit_data',
          maxSize: 20
        },
        {
          header: '',
          cell: (row) => (<a href="#" onClick={() => DeleteSlider(true, row.renderValue())}><BsTrash3Fill color='red' className="fs-6"/></a>),
          accessorKey: 'delete_data',
          maxSize: 20
        }
      ],[])    




  return (
    <>

      <div 
        className="container"
      >

        <div 
          className='row fw-bold fs-2 text-sucess me-1 mb-7 mt-4 flex gap-10 space-between'
        >
          <span 
            className="fs-4 text-black col-11"
          >
            All Sliders
          </span>
          <span className='mt-1 cursor-pointer col-1 flex justify-end' 
            onClick={() => {
              setOpenSlide(true)
            }}      
          >
            <BsHighlighter className="fs-5 hover:text-blue-600" />
          </span>
        </div>                         

        <div 
          className="row"
        >
          {
            isLoading && !isRefetching &&  <div          
              className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
              style={{ height: '500px' }}
            >
              <div 
                className="mx-auto"
              >
                <ClipLoader color="#36d7b7" size={50} loading={true} />
              </div>
            </div>
          }
          {
            isLoading && isRefetching  &&  <div 
              className="flex md:d-flex xl:flex-row h-[400px] justify-center items-center mt-20"
            >
              <ClipLoader color="#36d7b7" size={50} loading={true} />
            </div>
          }
        </div>

        {
          !isLoading && (data?.slider?.sliders.length > 0) && 
            <div 
              className="mb-3 mt-1 mx-auto pb-8 rounded-none overflow-x-scroll overflow-y-hidden"
            >                              
              <Table
                data={data?.slider?.sliders}
                columns={SLIDERS} 
                showNavigation={false} 
                searchPlaceHolder='search for employees ...' 
                path='students' 
                from='students' 
                pageNos={pages}
                onClick={(no) => {
                 setPerPage(no)
                }}
                searchTerm={(word) => {
                 setSearchQuery(word)
                }}
              />                       
            </div>
          } 



         <div className="p-2"></div>

         <div 
           className="row"
         >
            { 
              !isLoading && !isRefetching && (data?.slider?.sliders.length > 0) && 
                <Pagination onClick={(data) => {
                    setCurrentPage(data)
                    setTimeout(() => {
                      refetch()   
                    }, 1000)
                  } 
                } 
                perPageNo={perPage} 
                currentPageNo={currentPage} 
                noOfPages={data?.slider?.noOfPages} 
                hasNextPage={data?.slider?.hasNextPage} 
                hasPreviousPage={data?.slider?.hasPreviousPage} 
                />    
            }
            { 
              !isLoading && isRefetching && (data?.slider?.sliders.length > 0) && 
                <Pagination onClick={(data) => {
                    setCurrentPage(data)
                      setTimeout(() => {
                      refetch()   
                    }, 1000)
                  } 
                } 
                perPageNo={perPage} 
                currentPageNo={currentPage} 
                noOfPages={data?.slider?.noOfPages} 
                hasNextPage={data?.slider?.hasNextPage} 
                hasPreviousPage={data?.slider?.hasPreviousPage} 
                />    
            }
         </div>

         <div className="p-5"></div>





      </div>



      {
        openDeleteImage && 
          <DeleteAdvertSlider onClick={
              () => {
                refetch()
                setOpenDeleteImage(false)
              }
            } 
            toogleImageSlider={openDeleteImage} 
            data={deleteImage}
            user={user}
          />
      } 

      {   
        openSlide && <AddSlideModal
             onClick={
              () => {
                refetch()
                setOpenSlide(false)
              }
            } 
            openAddSlide={openSlide} 
            user={user}
          />
      }    

      {
        openEditImage && 
          <EditSlideModal
            onClick={
             () => {
               refetch()
               setOpenEditImage(false)
             }
            } 
            openAdvertSlider={openEditImage} 
            data={editImage} 
            user={user}
          />
      } 
                
      {
        openImagePreview && 
          <ViewImageSlide 
            onClick={ 
             () => {
               refetch()
               setOpenImagePreview(false)
             }
            } 
            toogleImageSlider={openImagePreview} 
            data={theImage}

          />
      }                  

    </>
  );
}

