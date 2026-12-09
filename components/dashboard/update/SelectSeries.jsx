"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { BiChevronDown } from "react-icons/bi"
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";
import { useStore } from "@/state/store";
import './css/select_category.css'



export default function SelectSeries({ selectedManufacturer, selectedModel, series = [], selectedSerieName, onChange }) 
{
    const advertState = useStore((state) => state)
    const [search, setSearch] = useState("")
    const [open, setOpen] = useState(false)
    const [id] = useState(Math.random()*31)
    const [placeHolder, setPlaceHolder] = useState("")
    const [holdData, setHoldData] = useState("")
    const [isSelected, setIsSelected]= useState(false)
    const [changeView, setChangeView]= useState(-1)
    const [isHovered] = useState(false)

    const itemRef = useRef();

    useEffect(() => 
    {
        if (isSelected && itemRef.current) 
        {
         //   itemRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
         //   itemRef.current.style.backgroundColor = 'lightblue';
        }
    }, [isSelected, changeView]);

    useEffect(() => 
    {
    }, [selectedSerieName]);

    let isOpen = open ? 'max-h-160 border py-2 px-3  p-5' : 'max-h-0 border-0'

    useEffect(() => 
    {
       if((selectedManufacturer === -1 || selectedModel === -1) && series?.length === 0)
       {
         setPlaceHolder("First select model")
         advertState.setSerieName("") 
       }
       if((selectedManufacturer != -1 || selectedModel != -1) && series?.length === 0)
       {
          setPlaceHolder("No Series")
       }
       if((selectedManufacturer === -1 || selectedModel === -1) && series?.length > 0)
       {
          setTimeout(() =>
          {  
            if(advertState.getSerieName()  === "")
            {
               setPlaceHolder("First select model")
               setHoldData("")
               setSearch("")
            } else {          
               if(selectedModel === -1)
               {console.log("YYYeeeeeeeeeeeaaaaah")
                  setPlaceHolder("Select Serie")
                  setHoldData("")
                  setSearch("")
               } else {     
                  console.log("hdhdhdudidodoekeiruru")             
                  setSearch(advertState.getSerieName())
                  setHoldData(advertState.getSerieName()) 
               }
            }
          }, 100)
       }
    }, [])

    useEffect(() => 
    {
       setPlaceHolder("First select a model")
       setSearch("")
       setHoldData("") 
    }, [selectedManufacturer, selectedModel])

    useEffect(() => 
    {
       setTimeout(() => 
      { 
         if((selectedManufacturer === -1 || selectedModel === -1) && series?.length === 0)
         {
            setPlaceHolder("First select a model")             
            setSearch("")
            setHoldData("")      
            advertState.setSerieName("")
         }
         
         if((selectedManufacturer != -1 && selectedModel != -1) && series?.length === 0)
         {
            setPlaceHolder("No Serie")         
         }
         
         if((selectedManufacturer != -1 || selectedModel != -1) && series?.length > 0)
         {
            setTimeout(() =>
            {  
               if(advertState.getSerieName()  === "")
               {
                  setPlaceHolder("Select Serie")
                  setHoldData("")
                  setSearch("") 
                  console.log("qqqqqqqqqqsssssssss")
               } else {          
                  setSearch(advertState.getSerieName())
                  setHoldData(advertState.getSerieName()) 
                  console.log("lkjuyhgf")
               }
            }, 100)        
         }
      }, 200)       
    }, [series])

    useEffect(() => 
    {

    }, [open])

    const serieSearch  = useMemo(() => 
    {
       const others = series?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	

       const popular = '' //series?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)

      //  if(others?.length > 0)
      //  {
      //     if(popular?.length === 0)
      //     {
      //        return others
      //     }
      //     if(popular?.length > 0)
      //     {
      //        Object.assign(others, popular)
      //        return others
      //     }
      //  } else 
      //    if(others?.length === 0) 
      //    {
      //       if(popular?.length === 0)
      //       {
      //          return others
      //       }
      //       if(popular?.length > 0)
      //       {
      //          return popular
      //       }
      //  }

      return others
    }, [series, search])

    const statePopularSearch  = useMemo(() => 
    {
       const OPTIONS = series?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
       return OPTIONS
    }, [series, search])

   //  useMemo(() => setSearch(value), [value])

    const hasItem = (search) => 
    {
       const OPTIONS = series?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
       if(OPTIONS?.length > 0)
       {
         //  itemRef.current.style.backgroundColor = 'lightblue';
          setIsSelected(true)
       } else {
          setIsSelected(false)
       }
    }

  return (
        
      <>
      
        <div 
          id={`Select ${id}`} className="position-relative w-100"
          onMouseLeave={
          () => {
             setOpen(false)
             setSearch(holdData)
            }
          }
        >
          <p className="mb-1">Select Series</p>
          <div
            onClick={
            () => {
                setOpen(!open)
              } 
            }
            className={`bg-white w-100 flex align-items-center justify-content-between rounded-1`}
            style={{
              border: '1px solid',
              borderColor: isHovered ? '#b1adad' : '#b7b9bd', // Changes from danger (hover) to primary (default)
              transition: 'border-color 300ms ease-in-out',
            }}                              
          >
            {/* className="bg-opacity-75 focus:border-indigo-200 focus:bg-white focus:ring-2 focus:ring-indigo-100 text-base outline-none text-gray-700 leading-8 transition-colors"  */}
            <input 
              value={search}
              className="w-100 rounded-0" 
              type="text" name="typeSearch" id="typeSearch" placeholder={placeHolder} 
              autoComplete="false"
                     disabled={(selectedManufacturer === -1 || selectedModel === -1) ? true : false}
                     onChange={
                        (e) => {
                           let selected = e.target.value
                           if(selected === "")
                           {
                              setHoldData("")
                           }
                           setSearch(selected)  
                       }
                     }
                     onClick={
                       (e) => {
                          let selected = e.target.value
                          setSearch("")
                          hasItem(selected)
                          setChangeView(Math.random()*31515)
                       }
                     }
          />  

           {             
             (selectedManufacturer === -1 || selectedModel === -1) && <BiChevronDown 
              size={30} 
              className={`${open && "rotate-180"}`} 
              onClick={() => {
                setOpen(!open)
               }
              } 
              style={{ width: '60px' }}
            />
           }         

          </div>
          {/* //////////////// */}
          {/* className={`overflow-y-auto shadow scrollbar-thin max-h-fit h-[400px] scrollbar-thumb-indigo-300 scrollbar-track-green-200 dark:bg-gray-800 dark:border-gray-700 */}
          <ul
            className={`bg-white -mt-n2 position-absolute w-100 overflow-auto shadow`}
            onMouseLeave={
              () => {
                setOpen(false)
              }
            }
            style={{ height: open ? '300px' : '0px', zIndex: '9999999' }}
          > 
          {/* hover:bg-green-600 hover:border-2 hover:border-green-200 hover:text-white */}
           {
              search?.length === 0 && (selectedManufacturer != -1 || selectedModel != -1) && series?.length != 0 &&
                <li 
                  className={`${isOpen} line cursor-pointer pt-3 fw-bold`}
                           onClick={
                              () => {
                                 setIsSelected(false)
                                 setSearch("")
                                 setHoldData("")
                                 onChange("", -1)
                                 advertState.setSerie(-1)
                                 advertState.setSerieName("")
                                 advertState.setTrims([])
                                 advertState.setTrim(-1)
                                 advertState.setTrimName("")
                                 setOpen(false)
                              }
                           }
                >
                  Select Series
              </li>
           }
           {/* {  
              search?.length === 0 && selectedCountry != -1 && states?.popular_states?.length > 0 &&               
                <li 
                  className={`${isOpen} bg-secondary text-white fw-bold`}
                >
                  Popular States
                </li>
            }            */}
            {
              series?.length > 0 && search?.length === 0 && (selectedManufacturer !== -1 || selectedModel !== -1) && series?.map((serie, index) => 
              {

               
                 return (
                              <li 
                                 key={index} ref={itemRef}
                                 className={
                                  `line list-group-item pt-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      serie?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                       onClick={
                                          () => {
                                             onChange(serie?.name, serie?.id)
                                             setOpen(false)
                                             setSearch(serie?.name)
                                             setHoldData(serie?.name)                     
                                             hasItem(serie?.name)
                                             advertState.setSerie(serie?.id)
                                             advertState.setSerieName(serie?.name)
                                             advertState.setTrims([])
                                             advertState.setTrim(-1)
                                             advertState.setTrimName("")
                                             setOpen(false)
                                          }
                                       }
                                       onFocus={
                                          () => {
                                             setOpen(true)
                                             setSearch("")
                                          }
                                       }
                              >
                                 {serie?.name}
                              </li>
                              )
                        })
         } 
                     {/* {  search?.length === 0 && selectedCountry != -1 && states?.popular_states?.length > 0 &&                     
                        <li 
                           className={`${isOpen} bg-secondary text-white fw-bold`}
                        >
                           Other States
                        </li>
                     } */}
                     {/* {
                        states?.states?.length > 0 && search?.length === 0 && selectedCountry != -1 && states?.states?.map((state, index) => 
                        {
                           return (
                              <li 
                                 // key={index} ref={el => itemRef.current[state?.id] = el}
                                 key={index} ref={itemRef}
                                 className={
                                  `line list-group-item pt-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      state?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(state?.name, state?.id)
                                       setSearch(state?.name)
                                       setHoldData(state?.name)                     
                                       hasItem(state?.name)       
                                       advertState.setStates(state?.id)
                                       advertState.setStateName(state?.name) 
                                       advertState.setLGAS([])
                                       advertState.setLGA(-1)
                                       advertState.setOurLgaName("")
                                       setOpen(false)
                                    }
                                 }
                                 onFocus={
                                    () => {
                                       setOpen(true)
                                       setSearch("")
                                    }
                                 }
                              >
                                 {state?.name}
                              </li>
                              )
                        })
                     } */}

                     {
                        serieSearch?.length > 0 && search?.length > 0 && (selectedManufacturer != -1 || selectedModel != -1) && serieSearch?.map((serie, index) => 
                        {
                           return (
                              <li 
                                 // key={index} ref={el => itemRef.current[state?.id] = el}
                                 key={index} ref={itemRef}
                                 className={
                                  `line list-group-item pt-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      serie?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(serie?.name, serie?.id)
                                       setOpen(false)
                                       setSearch(serie?.name)
                                       setHoldData(serie?.name)                     
                                       hasItem(serie?.name)
                                       advertState.setSerie(serie?.id)
                                       advertState.setSerieName(serie?.name)
                                       advertState.setTrims([])
                                       advertState.setTrim(-1)
                                       advertState.setTrimName("")
                                       setOpen(false)
                                    }
                                 }
                                 onFocus={
                                    () => {
                                       setOpen(true)
                                       setSearch("")
                                    }
                                 }
                              >
                                 {serie?.name}
                              </li>
                              )
                        })
                     }

                     {
                        serieSearch?.length === 0 && (selectedManufacturer === -1 || selectedModel === -1) && series?.length != 0 && <div 
                           className={`w-100 hover:bg-green-600 hover:border-2 p-3 hover:border-green-200 hover:text-white cursor-pointer bg-opacity-75 focus:border-indigo-200 text-base outline-gray-200 text-gray-700 leading-8 transition-colors duration-200 ease-in-out overflow-auto`}
                           onClick={
                           () => {
                                 onChange("", -1)
                                 setOpen(false)
                                 setIsSelected(false)
                           }
                        }
                        >
                        No Match Found
                     </div>
                     }                                                       
          </ul>          

        </div> 
          
      
      </>      
      
  );
  
}
