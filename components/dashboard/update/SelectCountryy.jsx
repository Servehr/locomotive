"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BiChevronDown } from "react-icons/bi"
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";
import { useStore } from "@/state/store";
import './css/select_category.css'



export default function SelectCountryy({ placeHolder, countries, selectedCountry, edit, onChange }) 
{
  const advertState = useStore((state) => state)
  
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const [selected, setSelected] = useState(advertState.getStateModel());

  const [isOpen, setIsOpen] = useState(false); 
  const [search, setSearch] = useState("") 
  const [holdData, setHoldData] = useState("")

  const [theCountry, setTheCountry] = useState(advertState.getCountry())  
  const [neverCall] = useState(-1)
  const [refresh, setRefresh] = useState(-1)
  const [isHovered] = useState(false)
  const [nothing] = useState(-1)
  
  useEffect(() => 
  {
     setInputValue(selectedCountry)
     setHoldData(selectedCountry)
     setData(countries)
  }, [])

  useEffect(() => 
  {

  }, [isOpen])

  useEffect(() => 
  {
   
  }, [inputValue])

  const countrySearch  = useMemo(() => 
  {
   //   const others = states?.states?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)	
     const searchedCountry = countries?.filter((x) => x?.name?.toString().toLocaleLowerCase().indexOf(search?.toString().toLowerCase()) !== -1)
     return searchedCountry

  }, [search])  

  return (
        
      <>
      
        <div 
          className="position-relative w-100"
          onMouseLeave={
          () => {
             setIsOpen(false)
             setInputValue(holdData)
            }
          }
        >
          <p className="mb-1">Select Manufacturer</p>
          <div
            className={`bg-white w-100 flex align-items-center justify-content-between rounded-1`}
            style={{
              border: '1px solid',
              borderColor: isHovered ? '#b1adad' : '#b7b9bd', // Changes from danger (hover) to primary (default)
              transition: 'border-color 300ms ease-in-out',
            }}           
          >
            {/* className="bg-opacity-75 focus:border-indigo-200 focus:bg-white focus:ring-2 focus:ring-indigo-100 text-base outline-none text-gray-700 leading-8 transition-colors"  */}
            <input 
              defaultValue={inputValue}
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
                           setHoldData(selected)
                       }
                     }
                     onClick={
                       (e) => {
                          let selected = e.target.value
                          setInputValue("")
                          setSearch("")
                          setIsOpen(true)
                        //   hasItem(selected)
                        //   setChangeView(Math.random()*31515)
                       }
                     }
          />  

            <BiChevronDown 
              size={30} 
              className={`${open && "rotate-180"}`} 
              onClick={() => {
                setIsOpen(!open)
               }
              } 
              style={{ width: '60px' }}
            />         

          </div>
          <ul
            className={`bg-white -mt-n2 position-absolute w-100 overflow-auto shadow ${ isOpen === true ? 'h-auto' : 'd-none' }`}
            onMouseLeave={
              () => {
                setIsOpen(false)
              }
            }
            style={{ zIndex: '9999999' }}
          >
           {
              inputValue?.length === 0 && countries?.length > 0 &&                    
                <li 
                  className={`line cursor-pointer pt-3 ps-3`}
                  onClick={
                    () => {
                      setSelected("")
                      advertState.setCountry(-1)
                      advertState.setCountryName("")
                      advertState.setStates(-1)
                      advertState.setStateName("")
                      advertState.setLGA(-1)
                      advertState.setLgaName("")
                      onChange("", -1)
                    }
                  }
                  style={{ height: '50px' }}
                >
                  Select Manufacturer
              </li>
           }  
           {
              inputValue?.length === 0 && countries?.length > 0 &&  countries?.map((country, index) => 
              {
                return (
                    <li 
                      key={index}
                      className={
                                  `line list-group-item py-3 ps-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      country?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                onClick={() => 
                                {
                                    setInputValue(country?.name);
                                    setHoldData(country?.name)
                                    advertState.setCountry(country?.tb_id)
                                    advertState.setCountryName(country?.name)
                                    advertState.setStates(-1)
                                    advertState.setStateName("")
                                    advertState.setLGA(-1)
                                    advertState.setLgaName("")   
                                    onChange(country?.name, country?.tb_id)                          
                                }}
                    >
                      {country?.name}
                    </li>
                  )
              })             
           }
           {/* {
              countrySearch?.length > 0 && search?.length > 0 && countrySearch.map((country, index) => {
                  return (
                     <li 
                      key={index}
                      className={
                                  `line list-group-item pt-3 ps-3 w-100 hover:bg-blue-600 hover:border-2 hover:border-green-200 
                                   hover:text-white cursor-pointer focus:border-indigo-200 
                                   text-base outline-gray-200 text-gray-700 leading-8 transition-colors 
                                   duration-200 ease-in-out overflow-auto ${isOpen}
                                   ${
                                      country?.name?.toLowerCase() === holdData?.toLowerCase() &&
                                      "bg-info text-white"
                                    }
                                 `}
                                onClick={() => 
                                {
                                    setInputValue(country?.name);
                                    setHoldData(country?.name)
                                    advertState.setCountry(country?.tb_id)
                                    advertState.setCountryName(country?.name)
                                    advertState.setStates(-1)
                                    advertState.setStateName("")
                                    advertState.setLGA(-1)
                                    advertState.setLgaName("")
                                    // setRefresh(Math.random()*(317*953))  
                                    setIsOpen(false);                               
                                }
                                }
                      style={{ height: '50px' }}
                    >
                      {country?.name}
                    </li>
                  )
              })
            } */}
         </ul>        

        </div> 
          
      
      </>      
      
  );
  
}
