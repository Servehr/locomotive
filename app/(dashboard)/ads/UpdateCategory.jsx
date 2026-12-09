"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BsCaretDownFill, BsCaretUpFill } from "react-icons/bs";
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";



export default function UpdateCategory({ placeHolder, categories, categoryId, onClick, choice }) 
{
  const [suggestion, setSuggestion] = useState(false)
  const [selected, setSelected] = useState('')

  const dropdownRef = useClickOutside(() => setSuggestion(false));

  useEffect(() => 
  {
    setSelected(choice)
  }, [])

  return (
        
      <div
        ref={dropdownRef}
        className="form-group"
      >
        <div 
          className="dropdown custom-select-container"
        >
          <div 
            className="w-full position-relative"
          >
            <label 
              htmlFor="customInput" 
              className="form-label text-secondary fw-bold"
            >
              {/* Change Option */}
            </label>
            <div 
              className="input-group"
            >
              <input 
                type="text" 
                defaultValue={placeHolder}
                value={selected ? selected : placeHolder }
                className="form-control typein" id="customInput" 
                style={{ borderColor: '#c9c6c6' }}
                onClick={
                  () => {
                    setSuggestion(!suggestion)
                  }
                } 
              />
              <span 
                className="input-group-text bg-secondary px-4"
              >
                { suggestion && <BsCaretDownFill color="white" onClick={() => { setSuggestion(false) }} /> }
                { !suggestion && <BsCaretUpFill onClick={() => { setSuggestion(true) }} /> }
              </span>
            </div>
            { 
              suggestion && 
                <div 
                  className='w-100 z-index-3 position-absolute'
                  style={{ zIndex: 99999999 }}
                >
                  <ul 
                    className="searchList overflow-y-auto border border-secondary text-secondary col-12 col-md-12 px-1 z-50 mt-1 rounded-3 shadow bg-body-tertiary" 
                    aria-labelledby="selectInput"
                    style={{ height: '400px' }}
                  >                               
                    <li
                      onClick={
                        () => {
                          setSelected("")
                          onClick('-1')
                          setSuggestion(false)
                        }
                      }                                                    
                    >
                      - Select - 
                    </li>
                    { categories?.map((category) => {
                      return (
                               <li
                                  onClick={
                                   () => {
                                      setSelected(category?.name)
                                      onClick(category?.name, category?.id)
                                      setSuggestion(false)
                                    }
                                  }
                                  // selected ? category?.id === categoryId && "bg-info text-white"
                              >
                                <a className="dropdown-item" href="#" data-value="lagos">{ category?.name }  </a>
                              </li>
                            )
                          })
                    }
                  </ul>
                </div>
            }

          </div>
        </div>
      </div>        
      
  );
}
