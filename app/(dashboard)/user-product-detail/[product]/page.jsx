import "/public/assets/scss/app.scss";
import React from "react";
import { cookies } from "next/headers";
import UserProductDetail from "./UserProductDetail";

export const metadata = {
  title:
    "User Product Detail || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
};
export default function page({ params }) {
  
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')
  console.log(params.product)

  return (
    <>
       <UserProductDetail user={cookie?.value} product={params.product} />
    </>
  );
}
