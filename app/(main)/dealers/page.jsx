import Brands from "@/components/common/Brands";
import Footer1 from "@/components/footers/Footer1";
import Header2 from "@/components/headers/Header2";
import Contact from "@/components/otherPages/Contact";
import React from "react";
import Link from "next/link";
import Header1 from "@/components/headers/Header1";
import Dealerz from "./dealerz";

export const metadata = {
  title:
    "Dealers || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
    description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
};
export default function page() 
{
  return (
    <>
      <section 
        className="flat-title mb-40 bg-light"
        style={{ paddingTop: '200px' }}
      >
        <div 
          className="container">
          <div className="row">

            <div className="col-lg-12">
              <div className="title-inner style">
                <div className="title-group fs-12">
                  <Link className="home fw-6 text-color-3" href={`/`}>
                    Home
                  </Link>
                  <span>Used cars for sale</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="flat-property"
        style={{ marginTop: '-50px' }}        
      >
        <div 
          className="container"
        >
          <div 
            className="row"
          >
          
              <Dealerz />

          </div>
        </div>
      </section>
      {/* <Brands /> */}


      <div className="mt-5 pt-5"></div>
      
      <Footer1 />
    </>
  );
}
