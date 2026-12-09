
import React, { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
import { TailSpin } from 'react-loader-spinner';
import api from "@/util/api";
import currencyFormatter from "@/util/currency-formatter";
import { BsGeoAltFill } from "react-icons/bs";
import './header.css'
import Image from "next/image";


export default function SearchEngine() 
{
  // const Session = UseStore((state) => state)
  const router = useRouter()
  // const advertState = UseStore((state) => state)
  const [borderCharcter, setBorderCharacter] = useState("")
  const [keyword, setKeyWord] = useState("")
  const [destination, setDestination] = useState("")
  const [search, setSearch] = useState([])
  const [holdData, setHoldData] = useState("")
  const [isFetching, setIsFetching] = useState(false)
  const [isHovered, setIsHovered] = useState(false);

  const controller = new AbortController()
    
  useEffect(() => 
  {
    if(keyword?.length < 3)
    {
          return;
    }
    searchProduct(keyword)
    return () => {
      controller.abort()
    }
  }, [keyword])

  useEffect(() => 
  {
     router.push(destination)
  }, [destination])

  useEffect(() => 
  {
     router.push(destination)
  }, [destination])

  const setBorderBehaviour = (value) => 
  {
    setBorderCharacter(value)
  }

  let searchProduct = async (search) => 
  {
    setIsFetching(true)
    // const response = await fetch(`/api/search-product/${search}`)
    const response = await api.get(`/api/search-product/${search}`,  { signal: controller.signal })
    console.log(response?.data?.status)
    if(response?.data?.status === 200)
    {
       setIsFetching(false)
       setSearch(response?.data?.data)
    } else 
       if(response?.data?.status === 400)
       {
         setIsFetching(false)
         setSearch(response?.data?.data)
       } 
       if(response?.data?.status === 'active')
       {
         setIsFetching(false)
         setSearch([])
       }
    }  

  return (
    <>
      <div 
        className="container justify-content-center align-items-center text-center pb-3" 
        style={{ paddingTop: '10px', zIndex: 9999999999 }}
        >
          <div 
            className="row align-items-start"
          >
            <div 
              className="col-1 col-md-2 hidden md:block"
            >
                    
            </div>

            <div 
              className="col-12 col-md-8 pt-1"
            >
              <input 
                 type="text" 
                 className="col-12 form-control bg-white rounded-pill" id="exampleInput border border-primary-subtle" 
                 placeholder="Search by Manufacturer, Model" 
                 style={{ padding: '24px', borderWidth: '3px' }} 
                 autoComplete="off"
                 onFocus={() => {
                    setBorderBehaviour(`border border-2 border-blue-500`)
                 }} 
                 onBlur={() => {
                   setBorderBehaviour(``)                           
                 }}
                 onClick={(e) => {                      
                   let word = e?.target?.value
                   if(word?.length > 2)
                   {
                     setKeyWord(word)
                     //  searchProduct(word)
                   } else {
                     //   setKeyWord("")
                     setKeyWord(holdData)
                     setIsFetching(false)
                    } 
                    setBorderBehaviour(`border border-2 border-blue-500`)                                
                  }}
                  onMouseLeave={() => {
                    setBorderBehaviour(``) 
                  }}
                  onChange={(e) => 
                  {
                     let word = e?.target?.value
                     if(word?.length > 2)
                     {
                       setKeyWord(word)
                       setHoldData(word)
                      //  searchProduct(word)
                     } else {
                        setKeyWord("")
                        setIsFetching(false)
                     }                      
                  }}
                  onKeyUp={(e) => 
                  {
                    //    let word: string = e?.target?.value
                    //    console.log(word)                        
                    //    let kiyword: string = e.target.value;
                    //    if(kiyword?.length > 1)
                    //    {
                            
                    //    }                  
                    }
                   }
                 
              />

            { 
                isFetching &&  keyword?.length > 2 && 
                    <div                       
                      className="col-12 col-md-12 bg-white text-start px-3 rounded-4 shadow flex items-center justify-center"
                      style={{ height: '100px', paddingTop: '30px' }}
                    >                        
                      <TailSpin color="green" radius={1} height={30} />
                    </div>
            }
            { 
                !isFetching && search?.length === 0 &&  keyword?.length > 2 && 
                    <div                     
                      className="col-12 col-md-12 bg-white text-start px-3 py-3 rounded-4 shadow"
                    >                        
                        <p 
                          className='col-lg-12 text-danger fs-6 py-3 px-2 w-full text-center'
                        >
                            No result found for {keyword}
                        </p>
                    </div>
            }
            {/* drop-shadow-xl scrollbar-thin mh-50 dark:bg-gray-800 dark:border-gray-700 border-2 border-blue-100 */}
            {  
              !isFetching && search?.length > 0 && keyword?.length > 2 &&
                <div 
                    className='overflow-y-auto border align-seft-start border-secondary col-12 col-md-12 bg-white px-1 px-md-5 pt-3 pb-4 z-50 mt-1 rounded-3 shadow bg-body-tertiary'                        
                    onMouseLeave={() => 
                    {
                      setKeyWord("") 
                    }}
                    style={{ height: '600px' }}
                >
                    <div 
                        className='w-full flex mb-3'
                    >                        
                        {   
                            search && (search?.length === 1) && <div 
                                                                    className='bg-light w-full mt-2 font-bold text-black text-lg px-3 bg-blue-100 py-3'
                                                                > 
                                                                    1 result found for {keyword}                                                                 
                                                                </div>
                        }

                        {/* {   
                            search && (search?.length > 1) && <span className='col-span-12 mt-2 font-bold text-black text-lg px-3 bg-blue-100 py-3'> {search?.length} results found for {keyword} </span>
                        } */}

                        {   
                            search && (search?.length > 1)  && <>
                                                                    <div 
                                                                        className='col-12 col-md-10 fw-bold text-black fs-6 md:text-lg sticky-top'
                                                                    > 
                                                                        {search?.length} results found for {keyword}                                                               
                                                                    </div>
                                                                    {/* <div className='w-4/12 md:w-2/12 font-bold text-white text-sm md:text-md bg-green-600 hover:bg-blue-500 cursor-pointer rounded-md p-2'
                                                                        onClick={() => {
                                                                            setKeyWord("") 
                                                                            // Session.setSearch('/search-product')
                                                                            // alert("Here")
                                                                            // PageSearch.postMessage({ msg: 'keyword' })
                                                                            setDestination(`/search/${keyword}`)                                                                            
                                                                        }}
                                                                    >
                                                                        See All Product
                                                                    </div> */}
                                                                </>
                        }

                    </div>
                    
                    <div className='p-1'></div>
                    { 
                        search && search.map((search, index) => {
                            return (
                                <div 
                                    key={index}
                                    className='flex gap-4 row border-secondary pb-2 cursor-pointer hover:bg-gray-100 px-3 px-md-3 bg-light cursor-pointer bg-hover-primary rounded-2 pt-1'
                                        onClick={() => {
                                            setKeyWord("")
                                            setDestination(`/product-detail/${search?.slug}`)
                                        }}
                                        onMouseEnter={() => setIsHovered(true)}
                                        onMouseLeave={() => setIsHovered(false)}
                                        style={{
                                          backgroundColor: isHovered ? '#ffc107' : '#f8f9fa',
                                          transition: 'background-color 0.2s ease',
                                        }}
                                      >
                                        <div 
                                          className='pb-2 col-8 cursor-pointer px-md-3 px-2' 
                                        >
                                            <div 
                                                className="d-flex w-100 gap-1 gap-md-3 pb-1 items-start px-3 px-md-1 pt-2"
                                            >
                                                <div 
                                                    className="col-9 text-sucess fw-bold price-title text-start"
                                                >
                                                    {search?.title}
                                                </div>
                                                <div className="col-3 text-primary fw-bold"
                                                    >
                                                    <span 
                                                        className='uppercase fw-bold'
                                                    >
                                                        {currencyFormatter(search?.price)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex justify-left items-center text-[12px] md:text-[13px] lg:text-[14px] w-full text-red-500"
                                            >
                                                <BsGeoAltFill className="text-danger fw-bold mt-1" />
                                                <span className='uppercase font-bold text-primary ms-1'
                                                >
                                                    {search?.state}
                                                </span>
                                                <span 
                                                    className='ms-2'
                                                >
                                                    {search?.lga}
                                                </span>
                                            </div>
                                        </div>
                                        <div 
                                            className='col-3 flex justify-end  bg-cover bg-top object-cover'
                                        >
                                            <Image alt={`${search?.face_image}`} src={`${search?.face_image}`} width={45} height={10} className='rounded-1' style={{ width: '70px', height: '55px' }} />
                                        </div>
                                </div>
                            )
                        })
                            
                    }
                </div>
            }            

              {/* <div 
                className="col-12 col-md-12 bg-white text-start px-3 py-3 rounded-4 shadow"
                style={{ zIndex: 999999999, height: '700px' }}
              >
                <p>Hello</p>
              </div> */}

            </div>

            <div 
              className="col-1 col-md-2 hidden md:block"
            >
                    
            </div>

          </div>
      </div>          
    </>
  );
}
