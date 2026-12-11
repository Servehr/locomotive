import React from "react";
import "/public/assets/scss/app.scss";
import { cookies } from "next/headers";
import Catalogue from "./tabs/catalogue";



export const metadata = {
  title:
    "Product Catalogue || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};

export default function page() 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')

  return (
    <>
      
      {/* <div 
        className="dashboard-toggle"
      >
        Products
      </div> */}

      <Catalogue user={cookie?.value} />

    </>
  );
}
