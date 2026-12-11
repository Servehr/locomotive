import Header4 from "@/components/headers/Header4";
import React from "react";
import "/public/assets/scss/app.scss";
import ListingCategories from "@/components/dashboard/CategoryListing";
import CategoryListing from "@/components/dashboard/CategoryListing";
import { cookies } from "next/headers";


export const metadata = {
  title:
    "Add Listing || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
  description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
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

      <CategoryListing user={cookie?.value} />

    </>
  );
}
