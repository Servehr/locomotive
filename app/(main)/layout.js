// "use client";
import "rc-slider/assets/index.css";
import "../../public/assets/scss/app.scss";
import "swiper/css/effect-fade";
import "swiper/css/grid";
import "photoswipe/style.css";
// import { useEffect } from "react";
import BackToTop from "@/components/common/BacktoTop";
// import { usePathname } from "next/navigation";
import './home.css'
import Login from "@/components/modals/Login";
import SignUp from "@/components/modals/SignUp";
import Header1 from "@/components/headers/Header1";
import { Toaster } from 'react-hot-toast';
import AutoHubProvider from '../../providers/AutoHubProvider'
import { cookies } from "next/headers";


export const metadata = {
  metadataBase: new URL('https://eu2.contabostorage.com'),
  title:     
    "Home Page | AutoHub - Car Dealer & Rental",
    description: "AutoHub - Car Dealer & Rental"  
}


export default function RootLayout({ children }) 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')

  return (
    <>
          <div 
            id="wrapper"
          >
            <div 
              id="pagee" 
              className="clearfix"
            >
              <div 
                className="-fixed"
              >
                <Header1 user={cookie?.value} />
              </div>

              {children}

            </div>
          </div>

          {/* <div 
            className="position-fixed top-20 end-0 translate-middle-y rent text-white p-3 rounded-start shadow"
            style={{ zIndex: 1050, cursor: "pointer", top: "75%" }}
          >
            Rent A Car
          </div> */}

          {/* <div 
            className="position-fixed top-50 start-0 translate-middle-y buy text-white p-3 rounded-end shadow" 
            style={{ zIndex: 1050, cursor: "pointer" }}
          >
            Buy Cars
          </div> */}

          <div 
            className="position-fixed top-50 end-0 translate-middle-y rent text-white p-3 rounded-start shadow"
            style={{ zIndex: 1050, cursor: "pointer", backgroundColor: "green"  }}
          >
            Rent A Car
          </div>

          {/* <div 
            className="position-fixed top-50 start-0 translate-middle-y buy text-white p-3 rounded-end shadow" 
            style={{ zIndex: 1050, cursor: "pointer", backgroundColor: "green" }}
          >
            Rent A Car
          </div> */}

          {/* <Login /> */}
          {/* <SignUp /> */}
          <BackToTop />

    </>
  );
}
