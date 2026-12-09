"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { BiChevronDown } from "react-icons/bi"
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";
import { useStore } from "@/state/store";
import './css/select_category.css'



export default function SelectState({ selectedCountry, selectedState, selectedStateName, states = [], onChange }) 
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
    }, [selectedStateName]);

    let isOpen = open ? 'max-h-160 border py-2 px-3  p-5' : 'max-h-0 border-0'

    useEffect(() => 
    {
       if(selectedCountry === -1 && (states?.length === 0 || states?.states?.length === 0))
       {
         setPlaceHolder("First select a country")
         advertState.setStateName("")
         advertState.setLgaName("")  
       }
       if(selectedCountry != -1 && (states?.length === 0 || states?.states?.length === 0))
       {
          setPlaceHolder("No state")
       }
       if(selectedCountry != -1 && (states?.length > 0 || states?.states?.length > 0))
       {
          setTimeout(() =>
          {  
            if(advertState.getStateName()  === "")
            {
               setPlaceHolder("First select a country")
               setHoldData("")
               setSearch("")
            } else {          
               if(selectedState === -1)
               {
                  setPlaceHolder("Select State")
                  setHoldData("")
                  setSearch("")
               } else {                  
                  setSearch(advertState.getStateName())
                  setHoldData(advertState.getStateName()) 
               }
            }
          }, 100)
       }
    }, [])

    useEffect(() => 
    {
       setTimeout(() => 
      { 
         if(selectedCountry === -1 &&  (states?.states?.length === 0 || states?.length === 0))
         {
            setPlaceHolder("First select a country")                
            setSearch("")
            setHoldData("")      
            advertState.setStateName("")
            advertState.setLgaName("")  
         }
         
         if(selectedCountry != -1 && (states?.states?.length === 0 || states?.length === 0))
         {
            setPlaceHolder("No state") 
         }
         
         if(selectedCountry != -1 && (states?.length > 0 || states?.states?.length > 0))
         {
            setTimeout(() =>
            {  
               if(advertState.getStateName()  === "")
               {
                  setPlaceHolder("Select a state")
                  setHoldData("")
                  setSearch("") 
               } else {          
                  setSearch(advertState.getStateName())
                  setHoldData(advertState.getStateName()) 
               }
            }, 100)
         } 
      }, 200)       
    }, [states?.states, states?.popular_states, states])

    useEffect(() => 
    {         
      if(selectedCountry != -1 && (states?.length > 0 || states?.states?.length > 0))
      {       
         setTimeout(() =>
         {
            setSearch("")
            setHoldData("")
         }, 100)   
      } else {
            setPlaceHolder("First select a country")  
            setSearch("")
            setHoldData("") 
            advertState.setStateName("")
            advertState.setLgaName("")         
      }
    }, [selectedCountry])

    useEffect(() => 
    {         
      if(selectedCountry != -1 && selectedState === -1)
      {       
         setTimeout(() =>
         {
            setPlaceHolder("Select a state")
            setHoldData("")
            setSearch("") 
         }, 100)   
      }
    }, [selectedState])

    useEffect(() => 
    {

    }, [open])

    const stateSearch  = useMemo(() => 
    {
       const others = states?.states?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	

       const popular = states?.popular_states?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)

       console.log(popular)

       if(others?.length > 0)
       {
          if(popular?.length === 0)
          {
             return others
          }
          if(popular?.length > 0)
          {
             Object.assign(others, popular)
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
    }, [states, search])

    const statePopularSearch  = useMemo(() => 
    {
       const OPTIONS = states?.popular_states?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
       return OPTIONS
    }, [states, search])

   //  useMemo(() => setSearch(value), [value])

    const hasItem = (search) => 
    {
       const OPTIONS = states?.states?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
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
          <p className="mb-1">Select State - {selectedStateName}</p>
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
              disabled={selectedCountry === -1 ? true : false}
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
             selectedCountry !== -1 && <BiChevronDown 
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
              search?.length === 0 && selectedCountry != -1 && (states?.states?.length != 0 || states?.popular_states?.length != 0) &&
                <li 
                  className={`${isOpen} line cursor-pointer pt-3`}
                           onClick={
                              () => {
                                 setIsSelected(false)
                                 setSearch("")
                                 setHoldData("")
                                 onChange("", -1)
                                 advertState.setStatess([])
                                 advertState.setStates(-1)
                                 advertState.setStateName("") 
                                 advertState.setLGAS([])
                                 advertState.setLGA(-1)
                                 advertState.setOurLgaName("")
                                 setOpen(false)
                              }
                           }
                >
                  Select State
              </li>
           }
           {  
              search?.length === 0 && selectedCountry != -1 && states?.popular_states?.length > 0 &&               
                <li 
                  className={`${isOpen} bg-secondary text-white fw-bold`}
                >
                  Popular States
                </li>
            }           
            {
              states?.popular_states?.length > 0 && search?.length === 0 && selectedCountry != -1 && states?.popular_states?.map((state, index) => 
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
         } 
                     {  search?.length === 0 && selectedCountry != -1 && states?.popular_states?.length > 0 &&                     
                        <li 
                           className={`${isOpen} bg-secondary text-white fw-bold`}
                        >
                           Other States
                        </li>
                     }
                     {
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
                     }

                     {
                        stateSearch?.length > 0 && search?.length > 0 && selectedCountry != -1 && stateSearch?.map((state, index) => 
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
                                       setOpen(false)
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
                     }

                     {
                        stateSearch?.length === 0 && selectedCountry != -1 && (states?.states?.length != 0 || states?.popular_states?.length != 0) && <div 
                           className={`w-100 hover:bg-green-600 hover:border-2 p-3 hover:border-green-200 hover:text-white cursor-pointer bg-opacity-75 focus:border-indigo-200 text-base outline-gray-200 text-gray-700 leading-8 transition-colors duration-200 ease-in-out overflow-auto`}
                           onClick={
                           () => {
                              onChange("", -1)
                              setIsSelected(false)
                              setOpen(false)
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
