import React, { useEffect, useState } from 'react'
import { HiCloudUpload } from 'react-icons/hi'
import { useStore } from '../../state/store'
import { reduceImageSize } from './image'
import Image from "next/image";
import './css/image.css'
import { HiOutlineTrash } from "react-icons/hi";


export default function MultipleImageUpload({width, ICloudColour, onClick}) 
{
    const advertState = useStore((state) => state)
    const [userPassport] = useState("")
    const [uploadText] = useState("Click here to upload images")
    let photograph
    
    const [previewUrls, setPreviewUrls] = useState([]);
    const [ mainImagePosition, setMainImagePosition] = useState(-1)    
    const [thumbnail, setImages] = useState([])
    const [imageSizes] = useState([])
    const [images, setProductImages] = useState([]);    
    
    const [mainImageErrorMsg, setMainImageErrorMsg] = useState("")
    const [isHovered, setIsHovered] = useState(false);
    const [isMainHovered, setIsMainHovered] = useState(false);

    const [deletePosition, setDeletePosition] = useState(-1);
    const [markPosition, setMarkPosition] = useState(-1);

    useEffect(() => 
    {
        setTimeout(() => 
        {   
            photograph = document.querySelector('.theArea')
        }, 200)
        // console.log({ thumbnail, mainImageErrorMsg, width })
    }, [])

    useEffect(() => 
    {        
        let photo
        photo = document.querySelector('#passport')
    }, [userPassport])

    useEffect(() => 
    {        
        let imagesToSave = []
        for (let index = 0; index < previewUrls.length; index++) 
        {
            if(index === mainImagePosition)
            {
                imagesToSave.push({image: previewUrls[index], position: index, faceImage: mainImagePosition})
            } else {
                imagesToSave.push({image: previewUrls[index], position: index, faceImage: 0})
            }
        }
        onClick(imagesToSave, mainImagePosition)
    }, [previewUrls])

    const hover = () => 
    {
        let photo = null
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

    
    const markMainImage = (position) => 
    {
        setMainImagePosition(position)
        advertState.setImagePosition(position)
    }


    const handleMultipleImages = (e) => 
    {
        const files = Array.from(e.target.files)

        if (files.length > 0) 
        {
            setProductImages([...images, ...files])            

            Promise.all(
                files.map((file) =>    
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
                setPreviewUrls([...previewUrls, ...results]);
            });
        }     
        setMainImageErrorMsg("")    
    }

    const handleDeleteImage = (index) => 
    {
        const newImages = [...images];
        newImages.splice(index, 1);
        setImages(newImages);
      
        const newPreviewUrls = [...previewUrls];
        imageSizes.splice(index, 1);
        newPreviewUrls.splice(index, 1);
        setPreviewUrls(newPreviewUrls);
        if(mainImagePosition === index)
        {
            setMainImagePosition(-1)
            advertState.setImagePosition(-1)
        }
        if(mainImagePosition > index)
        {
            setMainImagePosition(mainImagePosition - 1)
            advertState.setImagePosition(mainImagePosition - 1)
        }
    }

    const hoverStyle = 
    {
      backgroundColor: !isHovered ? '#f1f2f3' : '#e20909',
      color: isHovered ? '#ffffff' : '#212529',
      transform: isHovered ? 'translateY(4px)' : 'translateY(0)',
      transition: 'all 0.2s ease-in-out',
      cursor: 'pointer',
    };

    const hoverMainStyle = 
    {
      backgroundColor: !isMainHovered ? '#f1f2f3' : '#0b6d37',
      color: isMainHovered ? '#ffffff' : '#212529',
      transform: isMainHovered ? 'translateY(4px)' : 'translateY(0)',
      transition: 'all 0.2s ease-in-out',
      cursor: 'pointer',
    };



    return (
          <>
            <div 
              className={`passportText ${ICloudColour} col-12 col-md-3 d-flex justify-center mt-5 p-5 rounded-4 text-center mx-auto font-bold upload border border-2 mb-4`}
              onClick={() => { 
                   hover() 
              }}
            > 
               <div 
                  className="cloudy col-4"
               >
                 <HiCloudUpload className={` ${ICloudColour} upload mx-auto`} style={{ fontSize: '36px' }} />
               </div>
               <span 
                 className='bg-white p-1 text-black flex text-center justify-center text-sm rounded-full opacity-50 w-full'
               >
                 {uploadText}
               </span>
            </div>
            <input 
              type='file' 
              id='passport' 
              name='passport' 
              className='passort p-5 upload' 
              multiple 
              onChange={handleMultipleImages}  
              hidden
            />

            <div className='container'>
              <div 
                className="col-12 col-md-10 mx-auto mt-10 overflow-x-auto d-flex flex-nowrap gap-3 py-3"
              >
                {
                    previewUrls && previewUrls.map((image, index) => {
                        let whenSet = (index === mainImagePosition) ? `col-6 col-md-2 z-30 border border-2 position-relative px-2 py-2 pb-4 bg-info` : `col-6 col-md-2 z-30 border border-2 position-relative`
                        return (
                                <div 
                                  className={whenSet} key={index}
                                  style={{ height: '165px', overflow: 'hidden' }}
                                >
                                   <div 
                                     className={`w-100 flex justify-content-between position-absolute p-1 cursor`} style={{ zIndex: '99999999' }}
                                   >
                                     <div 
                                       className={`flag-tag rounded-4 px-2 py-1 ${index === markPosition ? 'bg-success' : 'bg-white'}`}
                                       onMouseEnter={() => {
                                         setMarkPosition(index)
                                       } }
                                       onMouseLeave={() => {
                                        setMarkPosition(-1)
                                       }}
                                       onClick={() => markMainImage(index)}
                                     >
                                        <p
                                          style={{ fontSize: '12px', color: index === markPosition ? 'white' : 'black', cursor: 'pointer' }}
                                        >
                                            {'Mark as main image'}
                                        </p>
                                     </div>
                                     <div 
                                       className={`flag-tag rounded-4 px-2 py-1 cursor ${index === deletePosition ? 'bg-danger' : 'bg-white'}`}
                                    >
                                        <HiOutlineTrash  
                                          className={`${index === deletePosition ? 'bg-danger' : 'bg-white'}`}
                                          onMouseEnter={() => {
                                            setDeletePosition(index)
                                          } }
                                          onMouseLeave={() => {
                                            setDeletePosition(-1)
                                          }}
                                          onClick={() => handleDeleteImage(index)}
                                          style={{ color: index === deletePosition ? 'white' : 'black', cursor: 'pointer' }}
                                        />
                                     </div>
                                  </div>
                                   <div 
                                      className=""
                                   >
                                     <Image
                                       className="lazyload object-fit-cover"
                                       alt="image"
                                       src={`${image}`}
                                       width={450}
                                       height={338}
                                     />
                                   </div>
                                </div> 
                        )
                    })
                }
              </div>
            </div>   
          </>
    )
}
