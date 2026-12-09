"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { BiChevronDown } from "react-icons/bi"
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";
import { useStore } from "@/state/store";
import './css/select_category.css'



export default function SelectCondition({ conditions, selectedCondition, selectedConditionName, onChange }) 
{
    const advertState = useStore((state) => state)
    const [search, setSearch] = useState("")
    const [open, setOpen] = useState(false)
    const [id] = useState(Math.random()*31)
    const [placeHolder, setPlaceHolder] = useState("")
    const [holdData, setHoldData] = useState("")
    const [isSelected, setIsSelected]= useState(false)
    const [changeView, setChangeView]= useState(-1)
    const [isHovered, setIsHovered] = useState(false);

    const itemRef = useRef(0);

    useEffect(() => 
    {
        if (isSelected && itemRef.current) 
        {
         //   itemRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
         //   itemRef.current.style.backgroundColor = 'lightblue';
        }
    }, [isSelected, changeView]);

    let isOpen = open ? 'max-h-160 border py-2 px-3  p-5' : 'max-h-0 border-0'

    useEffect(() => 
    {
       setTimeout(() =>
       {  
         if(advertState.getConditionName()  === "")
         {
           setPlaceHolder("Select conditions")
           setHoldData("")
           setSearch("")
         } else {          
           setSearch(advertState.getConditionName())
           setHoldData(advertState.getConditionName()) 
         }
       }, 100)
    }, [])

    useEffect(() => 
    {

    }, [open])

    useEffect(() => 
    {
       setTimeout(() => 
      {          
         if(selectedCondition != -1 && conditions?.length > 0)
         {
            setPlaceHolder("Select colour")         
         }
         if(selectedConditionName != "" || selectedConditionName != null)
         {
            setSearch(selectedConditionName)
            setHoldData(selectedConditionName)
         } else {         
            setSearch("")
            setHoldData("")
         }
      }, 500)       
    }, [conditions, selectedConditionName])

    const conditionSearch  = useMemo(() => 
    {
       const OPTIONS = conditions?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
       return OPTIONS
    }, [conditions, search])

   //  useMemo(() => setSearch(value), [value])

    const hasItem = (search) => 
    {
       const OPTIONS = conditions?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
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
          <p className="mb-1">Select Condition</p>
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
                        //   hasItem(selected)
                          setChangeView(Math.random()*31515)
                       }
                     }
          />  

           <BiChevronDown 
              size={30} 
              className={`${open && "rotate-180"}`} 
              onClick={() => {
                setOpen(!open)
               }
              } 
              style={{ width: '60px' }}
            />        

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
              search?.length === 0 &&
                <li 
                  className={`${isOpen} line cursor-pointer pt-3 fw-bold`}
                           onClick={
                              () => {
                                 setIsSelected(false)
                                 setSearch("")
                                 setHoldData("")
                                 onChange("", -1)
                                 advertState.setCondition(-1)
                                 advertState.setConditionName("")
                                 setOpen(false)
                              }
                           }
                >
                  Select Conditions
              </li>
           }
           {/* {  
              search?.length === 0 && colours?.popular_colours?.length > 0 &&              
                <li 
                  className={`${isOpen} bg-secondary text-white fw-bold`}
                >
                  Popular Color
                </li>
            } */}
            {/* {
              colours?.popular_colours?.length > 0 && search?.length === 0 && colours?.popular_colours?.map((colour, index) =>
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
                                      colour?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(colour?.name, colour?.id)
                                       setSearch(colour?.name)
                                       setHoldData(colour?.name)                     
                                       hasItem(colour?.name)
                                       advertState.setColour(colour?.id)
                                       advertState.setColourName(colour?.name)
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
                                 {colour?.name}
                              </li>
                              )
                        })
         }  */}
                     {/* {  search?.length === 0 && colours?.popular_colours?.length > 0 &&
                        <li 
                           className={`${isOpen} bg-secondary text-white fw-bold`}
                        >
                           Other Color
                        </li>
                     } */}
                     {
                        conditions?.length > 0 && search?.length === 0 && conditions?.map((conditions, index) => 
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
                                      conditions?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(conditions?.name, conditions?.id)
                                       setSearch(conditions?.name)
                                       setHoldData(conditions?.name)                     
                                       hasItem(conditions?.name)
                                       advertState.setCondition(conditions?.id)
                                       advertState.setConditionName(conditions?.name)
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
                                 {conditions?.name}
                              </li>
                              )
                        })
                     }

                     {
                        conditionSearch?.length > 0 && search?.length > 0 && conditionSearch?.map((conditions, index) => 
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
                                      conditions?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                 onClick={
                                    () => {
                                       onChange(conditions?.name, conditions?.id)
                                       setSearch(conditions?.name)
                                       setHoldData(conditions?.name)                     
                                       hasItem(conditions?.name)
                                       advertState.setCondition(conditions?.id)
                                       advertState.setConditionName(conditions?.name)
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
                                 {conditions?.name}
                              </li>
                              )
                        })
                     }

                     {
                        conditionSearch?.length === 0 && <div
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
