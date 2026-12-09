import Brands from "@/components/common/Brands";
import Footer1 from "@/components/footers/Footer1";
import Header2 from "@/components/headers/Header2";
import Contact from "@/components/otherPages/Contact";
import React from "react";
import Link from "next/link";
import Header1 from "@/components/headers/Header1";
import Dealerz from "./dealer-list";
import DealerList from "./dealer-list";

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
        className="flat-title bg-light"
        style={{ paddingTop: '205px', marginBottom: '0px' }}
      >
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
          
              <DealerList />

          </div>
        </div>
      </section>
      {/* <Brands /> */}

      <div className="mt-5 pt-5"></div>
      
      <Footer1 />
    </>
  );
}
