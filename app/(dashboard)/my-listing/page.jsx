import React from "react";
import "/public/assets/scss/app.scss";
import { cookies } from "next/headers";
import Enlisting from "./product-listing/enlisting";



export const metadata = {
  title:
    "Product Listing || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};

export default function page() 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')

  return (
    <>
      
      <div 
        className="dashboard-toggle"
      >
        Products
      </div>

      <Enlisting user={cookie?.value} />

    </>
  );
}
