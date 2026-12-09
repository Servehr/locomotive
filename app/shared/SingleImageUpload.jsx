"use client"

import React, { useEffect, useState } from 'react'
import { HiCloudUpload } from 'react-icons/hi'
import { reduceImageSize } from './image'


export default function SingleImageUpload({width, space, ICloudColour, onClick}) 
{
    const [userPassport, setUserPassport] = useState("")
    const [passport, setPassport] = useState("")
    const [uploadText, setUploadText] = useState("Click to upload profile picture")
    let photograph

    useEffect(() => 
    {
      setTimeout(() => 
      {   
        photograph = document.querySelector('.theArea')
      }, 200)
    }, [])

    useEffect(() => 
    {
        onClick(passport)
    }, [passport])

    useEffect(() => 
    {        
        let photo
        photo = document.querySelector('#passport')
    }, [userPassport])

    const hover = () => 
    {
        let photo
        photo = document.querySelector('#passport')
        if(photo === null)
        {
            let photo
            photo = document.querySelector('#passport')
            photo.click()
        } else {
            photo.click()
        }
    }

    const displayPassport = (e) => 
    {
        let photo
        let cloud
        photo = document.querySelector('.theArea')
        cloud = document.querySelector('.cloudy')
        let passportUrl = URL.createObjectURL(e.target.files[0])
        photo.style.backgroundSize = 'cover'
        photo.style.width = '100px'
        photo.style.height = '100px'
        cloud.style.display = 'none'
        cloud.style.fontSize = '10px'
        setUploadText("Click to change")
        photo.style.backgroundImage = `url(${passportUrl})`

        const image = Array.from(e.target.files)
        Promise.all(
            image.map((file) => 
            {
                return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = async () => 
                {                        
                    let sizeToCalculate = reader.result
                    let x = await reduceImageSize(sizeToCalculate)
                    resolve(x)
                }
                reader.onerror = (error) => reject(error);
                });
            })
        ).then((results) => {
            let x = results[0]
            setPassport(x)
            setUserPassport(passportUrl)
        });

    }


    return (
          <>
              <div 
                  className={`position-relative theArea bg-cover bg-top object-cover mb-3 flex-col ${space} object-fit mt-10 border border-2 border-info px-10 py-12 flex justify-center items-center mx-auto cursor-pointer hover:text-green-300 uploader`}
                  onClick={() => { 
                    hover() 
                  }}
              >    
                    {/* <img src={userPassport} className='position-absolute object-fit rounded-full' width={50} height={50} /> */}
                    
                    <section 
                        className={`passportText ${ICloudColour} w-full d-flex justify-center mt-4 text-center mx-auto font-bold upload`}
                      > 
                        <div className="cloudy mb-2"
                        >
                            <HiCloudUpload className={`fs-4 text-black upload mx-auto`} />
                        </div>
                        <span className='px-2 border-danger text-black flex text-center justify-content-center text-sm rounded-3 w-100 whitespace-nowrap'>{uploadText}</span>
                    </section>
                    <input type='file' id='passport' name='passport' className='passort p-5 upload' hidden
                            onChange={(e) => {                                       
                                displayPassport(e)
                            }} 
                    />
              </div>
          </>
    )
}
