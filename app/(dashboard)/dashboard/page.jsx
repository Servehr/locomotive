import DashBoard from "@/components/dashboard/DashBoard";
import Sidebar from "@/components/dashboard/Sidebar";
import Header4 from "@/components/headers/Header4";
import "/public/assets/scss/app.scss";
import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata = {
  title:
    "Dashboard || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
  description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
};
export default function page() {
  
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')

  return (
    <>
      
      <DashBoard user={cookie?.value} />

    </>
  );
}
