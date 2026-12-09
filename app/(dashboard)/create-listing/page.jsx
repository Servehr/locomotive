import Sidebar from "@/components/dashboard/Sidebar";
import Header4 from "@/components/headers/Header4";
import React from "react";
import "/public/assets/scss/app.scss";
import AddListings from "@/components/dashboard/AddListingg";


export const metadata = {
  title:
    "Add Listing || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
  description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
};
export default function page() {
  return (
    <>
      <Sidebar />
      <div id="wrapper-dashboard">
        {/* <div id="pagee" className="clearfix">
          <Header4 />
        </div> */}
        <div id="themesflat-content"></div>
        <div className="dashboard-toggle">Show DashBoard</div>
        <AddListings />
      </div>
    </>
  );
}
