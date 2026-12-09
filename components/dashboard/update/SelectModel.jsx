"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BiChevronDown } from "react-icons/bi"
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";
import { useStore } from "@/state/store";
import './css/select_category.css'



export default function SelectModel({ selectedManufacturer, selectedModel, models = [], selectedModelName, onChange }) 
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

    const itemRef = useRef(0);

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
    }, [selectedModelName]);

    let isOpen = open ? 'max-h-160 border py-2 px-3  p-5' : 'max-h-0 border-0'

    useEffect(() => 
    {
       if(selectedManufacturer === -1 && (models?.length === 0 || models?.models?.length === 0))
       {
         setPlaceHolder("First select a manufacturer")
         advertState.setModelName("") 
       }
       if(selectedManufacturer != -1 && (models?.length === 0 || models?.models?.length === 0))
       {
          setPlaceHolder("No Model")
       }
       if(selectedManufacturer != -1 && (models?.length > 0 || models?.models?.length > 0))
       {
          setTimeout(() =>
          {  
            if(advertState.getModelName()  === "")
            {
               setPlaceHolder("First select a manufacturer")
               setHoldData("")
               setSearch("")
            } else {          
               if(selectedModel === -1)
               {
                  setPlaceHolder("Select State")
                  setHoldData("")
                  setSearch("")
               } else {                 
                  setSearch(advertState.getModelName())
                  setHoldData(advertState.getModelName()) 
               }
            }
          }, 100)
       }
    }, [])

    useEffect(() => 
    {
       if(selectedManufacturer === -1 || selectedModel === -1)
       {
         setPlaceHolder("First select a manufacturer")
         advertState.setModelName("") 
         setSearch("")
         setHoldData("")
       }
       console.log("++++++++") 
    }, [selectedManufacturer, selectedModel])

    useEffect(() => 
    {
       setTimeout(() => 
      { 
         if(selectedManufacturer === -1 &&  (models?.models?.length === 0 || models?.length === 0))
         {
            setPlaceHolder("First select a manufacturer")             
            setSearch("")
            setHoldData("")      
            advertState.setModelName("")
         }
         
         if(selectedManufacturer != -1 && (models?.models?.length === 0 || models?.length === 0))
         {
            setPlaceHolder("No manufacturer")         
         }
         
         if(selectedManufacturer != -1 && models?.models?.length > 0)
         {
            setTimeout(() =>
            {  
               if(advertState.getModelName()  === "")
               {
                  setPlaceHolder("Select a model")
                  setHoldData("")
                  setSearch("") 
                  console.log("qqqqqqqqqqsssssssss")
               } else {          
                  setSearch(advertState.getModelName())
                  setHoldData(advertState.getModelName()) 
                  console.log("lkjuyhgf")
               }
            }, 100)        
         }
      }, 200)       
    }, [models?.models, models?.popular_models, models])

    useEffect(() => 
    {

    }, [open])

    const stateSearch  = useMemo(() => 
    {
       const others = models?.models?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	

       const popular = models?.popular_models?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)

       if(others?.length > 0)
       {
          if(popular?.length === 0)
          {
             return others
          }
          if(popular?.length > 0)
          {
             Object.assign(others, popular)
             console.log(others)
             return others
          }
       } else 
         if(others?.length === 0) 
         {
            if(popular?.length === 0)
            {
               return others
            }
            if(popular?.length > 0)
            {
               return popular
            }
       }
    }, [models, search])

   //  useMemo(() => setSearch(value), [value])

    const hasItem = (search) => 
    {
       const OPTIONS = models?.models?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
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
          <p className="mb-1">Select Model</p>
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
                     disabled={selectedManufacturer === -1 ? true : false}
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
            selectedManufacturer !== -1 &&
            <BiChevronDown 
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
            style={{ height: open ? '500px' : '0px', zIndex: '9999999' }}
          > 
          {/* hover:bg-green-600 hover:border-2 hover:border-green-200 hover:text-white */}
           {
              search?.length === 0 && selectedManufacturer != -1 && (models?.models?.length != 0 || models?.popular_models?.length != 0) &&
                <li 
                  className={`${isOpen} line cursor-pointer pt-3`}
                           onClick={
                              () => {
                                 setIsSelected(false)
                                 setSearch("")
                                 setHoldData("")
                                 onChange("", -1)
                                 advertState.setModel(-1)
                                 advertState.setModelName("")
                                 advertState.setGenerations([])
                                 advertState.setGeneration(-1)
                                 advertState.setGenerationName("")
                                 advertState.setSeries([])
                                 advertState.setSerie(-1)
                                 advertState.setSerieName("")
                                 advertState.setTrims([])
                                 advertState.setTrim(-1)
                                 advertState.setTrimName("")
                                 advertState.setYear(-1)
                                 advertState.setYearName("")
                                 setOpen(false)
                              }
                           }
                  style={{ height: '50px' }}
                >
                  Select Model
              </li>
           }
           {  
              search?.length === 0 && selectedManufacturer != -1 && models?.popular_models?.length > 0 &&
                <li 
                  className={`${isOpen} bg-secondary text-white fw-bold`}
                >
                  Popular Models
                </li>
            } 
            {
              models?.popular_models?.length > 0 && search?.length === 0 && selectedManufacturer != -1 && models?.popular_models?.map((model, index) =>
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
                                      model?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(model?.name, model?.id)
                                       setSearch(model?.name)
                                       setHoldData(model?.name)                     
                                       hasItem(model?.name)
                                       advertState.setModel(model?.id)
                                       advertState.setModelName(model?.name)
                                       advertState.setGenerations([])
                                       advertState.setGeneration(-1)
                                       advertState.setGenerationName("")
                                       advertState.setSeries([])
                                       advertState.setSerie(-1)
                                       advertState.setSerieName("")
                                       advertState.setTrims([])
                                       advertState.setTrim(-1)
                                       advertState.setTrimName("")
                                       advertState.setYear(-1)
                                       advertState.setYearName("")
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
                                 {model?.name}
                              </li>
                              )
                        })
         }            
                     {  
                        search?.length === 0 && selectedManufacturer != -1 && models?.popular_models?.length > 0 &&
                        <li 
                           className={`${isOpen} bg-secondary text-white fw-bold`}
                        >
                           Other Models
                        </li>
                     } 
                     {
                        models?.models?.length > 0 && search?.length === 0 && selectedManufacturer != -1 && models?.models?.map((model, index) =>
                        {
                           return (
                              <li 
                                 // key={index} ref={el => itemRef.current[manufacturer?.id] = el}
                                 key={index} ref={itemRef}
                                 className={
                                  `line list-group-item pt-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      model?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(model?.name, model?.id)
                                       setSearch(model?.name)
                                       setHoldData(model?.name)                     
                                       hasItem(model?.name)
                                       advertState.setModel(model?.id)
                                       advertState.setModelName(model?.name)
                                       advertState.setGenerations([])
                                       advertState.setGeneration(-1)
                                       advertState.setGenerationName("")
                                       advertState.setSeries([])
                                       advertState.setSerie(-1)
                                       advertState.setSerieName("")
                                       advertState.setTrims([])
                                       advertState.setTrim(-1)
                                       advertState.setTrimName("")
                                       advertState.setYear(-1)
                                       advertState.setYearName("")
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
                                 {model?.name}
                              </li>
                              )
                        })
                     }  

                     {
                        stateSearch?.length > 0 && search?.length > 0 && selectedManufacturer != -1 && stateSearch?.map((model, index) => 
                        {
                           return (
                              <li 
                                 // key={index} ref={el => itemRef.current[manufacturer?.id] = el}
                                 key={index} ref={itemRef}
                                 className={
                                  `line list-group-item pt-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      model?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(model?.name, model?.id)
                                       setSearch(model?.name)
                                       setHoldData(model?.name)                     
                                       hasItem(model?.name)
                                       advertState.setModel(model?.id)
                                       advertState.setModelName(model?.name)
                                       advertState.setGenerations([])
                                       advertState.setGeneration(-1)
                                       advertState.setGenerationName("")
                                       advertState.setSeries([])
                                       advertState.setSerie(-1)
                                       advertState.setSerieName("")
                                       advertState.setTrims([])
                                       advertState.setTrim(-1)
                                       advertState.setTrimName("")
                                       advertState.setYear(-1)
                                       advertState.setYearName("")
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
                                 {model?.name}
                              </li>
                              )
                        })
                     }

                     {
                        stateSearch?.length === 0 && selectedManufacturer != -1 && (models?.models?.length != 0 || models?.popular_models?.length != 0) && <div 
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
