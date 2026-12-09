import Agents from "@/components/common/Agents";
import Brands from "@/components/common/Brands";
import Footer1 from "@/components/footers/Footer1";
import RecomandedCars from "@/components/common/RecomandedCars";
import Testimonials from "@/components/homes/home-10/Testimonials";
import Features from "@/components/homes/home-3/Features";
import Banner from "@/components/otherPages/about/Banner";

import React from "react";
import Header1 from "@/components/headers/Header1";

export const metadata = {
  title:
    "About Us || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
  description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
};
export default function page() {
  return (
    <>
      <Banner />
      
      {/* <Features /> */}

      {/* <div className="bg-info" style={{ marginTop: '200px' }}></div> */}

      {/* <div 
        className='container d-flex justify-content-between mt-7 mb-4 mx-auto my-5'
      > 
        <div 
          className="w-100 d-flex px-5"
        >
          <div 
            className='fw-bold fs-3 mt-5'
          >
            About Us
          </div>

          <div 
            className="fs-4 shadow py-5"
          >
            <p>
              Autohub Africa is a Nigerian company poised to revolutionize the automobile industry through a turn-key automobile services, ranging from land-vehicles to aviation, maritime, AI and space exploration. 
            </p>
            <p className="5">
              We are building an inter-business community for maximum utilization of automotive products.
            </p>
          </div>
        </div>

        <div style={{ height: '300px' }}></div>
      </div>       */}

      <Footer1 />
    </>
  );
}
