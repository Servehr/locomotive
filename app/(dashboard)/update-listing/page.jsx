import React from "react";
import "/public/assets/scss/app.scss";
import AddListing from "@/components/dashboard/create/add-list";
import { getCookieAction } from "@/actions/cookie";
import { cookies } from "next/headers";
import UpdateListing from "@/components/dashboard/update/update-list";



export const metadata = {
  title:
    "Create Product || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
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

      <UpdateListing user={cookie?.value} />

    </>
  );
}
