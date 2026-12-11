import "/public/assets/scss/app.scss";
import React from "react";
import { cookies } from "next/headers";
import ChangePass from "@/components/dashboard/ChangePass";

export const metadata = {
  title:
    "Messages || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};
export default function page() {
  
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')
  console.log(cookie?.value)


  return (
    <>
      
      <ChangePass user={cookie?.value} />

    </>
  );
}
