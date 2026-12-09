import React from "react";
import "/public/assets/scss/app.scss";
import AdvertSlider from "./AdvertSlider";
import { cookies } from "next/headers";


export const metadata = {
  title:
    "Slider || AutoHub - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};


export default function Slider() 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')
  
  return (
    <>
      <AdvertSlider user={cookie?.value} />
    </>
  );
}

