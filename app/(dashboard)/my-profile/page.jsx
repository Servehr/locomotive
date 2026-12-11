import "/public/assets/scss/app.scss";
import React from "react";
import { cookies } from "next/headers";
import MyProfile from "@/components/dashboard/MyProfile";


export const metadata = {
  title:
    "Profile || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};
export default function page() {
  
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')


  return (
    <>
      
      <MyProfile user={cookie?.value} />

    </>
  );
}

