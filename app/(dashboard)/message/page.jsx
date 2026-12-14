import DashBoard from "@/components/dashboard/DashBoard";
import Sidebar from "@/components/dashboard/Sidebar";
import Header4 from "@/components/headers/Header4";
import "/public/assets/scss/app.scss";
import React from "react";
import { cookies } from "next/headers";
import InboxMail from "./InboxMail";

export const metadata = {
  title:
    "Messages || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};
export default function page() 
{
  
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')


  return (
    <>
      
      <InboxMail user={cookie?.value} />

    </>
  );
}
