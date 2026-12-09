
import React, { CSSProperties, useEffect, useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Thumbs, FreeMode } from 'swiper/modules';
import { Autoplay } from 'swiper/modules';
import SwiperCore from 'swiper';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
// import { useRouter } from 'next/navigation'


// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation"
import "swiper/css/thumbs"
import { USAGE_PATH } from "../constant/Path";
import './css/swiper.css'

// import "./styles.css";


// import Swiper core and required modules

// install Swiper modules
SwiperCore.use([Navigation, Thumbs]);



export default function SlideThumbnail({ data, waterMark }) 
{
    
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  return (
    <>
        <div 
            className="relative"
        >
            {/* <div 
              className="py-1 px-2 border-2 border-blue-500 text-white round-md absolute w-fit h-fit m-3 z-50"
            >
               View enlarged image
            </div> */}
            {                    
            <Swiper
                    style={{
                    '--swiper-navigation-color': '#6545f7ff',
                    '--swiper-pagination-color': '#fff',
                    }}
                    spaceBetween={10}
                    autoHeight={true}
                    navigation={true}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="mySwiper2 flex justify-item item-center mb-14 md:mb-14 lg:mb-14"
                    // className="mySwiper2 h-[300px] md:h-[580px] lg:h-[580px] flex justify-item item-center mb-2 md:mb-5 lg:mb-5"
                >
                    
                    {
                        data?.length > 0 && data?.map((image, index) => 
                        {
                        return (
                            <SwiperSlide 
                                key={index}
                            >
                                <div 
                                    className="h-fit flex justify-center items-center"
                                >
                                    <img src={image?.image_url} className="object-fit"/>                                    
                                    <img 
                                        src={`${USAGE_PATH.WATER_MARK}${waterMark}`} 
                                        width={10} height={50} 
                                        className="absolute z-5 h-[60px] -mt-10"
                                        style={{ width: '200px' }}
                                     />
                                    {/* <img src={`https://eu2.contabostorage.com/531567a74f5740769e7b8d34e116cadd:autohub//aa/2025-08-18-profile-image-autohub-image68a34af2cd40f-1.jpg`} width={200} height={50} className="absolute z-5 h-[50px]" /> */}
                                </div>
                            </SwiperSlide>
                           )
                        })
                    }
            </Swiper>
            }
        </div>

        <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={10}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper -mt-1 md:-mt-10 lg:-mt-10"
        >
        {
            data?.length > 0 && data?.map((image, index) => 
            {
                return (                    
                    <SwiperSlide 
                        key={index}
                    >
                        <img 
                            src={image?.image_url}
                            className="object-contain md:object-cover md:p-1"
                            style={{ width: '150vw', height: '15vh', objectFit: 'cover' }}
                        />
                        {/* <img src={`${USAGE_PATH.WATER_MARK}${waterMark}`} width={500} height={500} className="absolute cursor-pointer" /> */}
                    </SwiperSlide>
                )
            })
        }
      </Swiper>

    </>
  );


}
