import Brands from "@/components/common/Brands";
import Footer1 from "@/components/footers/Footer1";
import Header2 from "@/components/headers/Header2";
import Contact from "@/components/otherPages/Contact";
import React from "react";
import Link from "next/link";
import Header1 from "@/components/headers/Header1";
import { cookies } from "next/headers";
export const metadata = {
  title:
    "Contact || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
  description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
};
export default function page() 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')

  return (
    <>
      <section 
        className="flat-title mb-40 bg-light"
        style={{ paddingTop: '200px' }}
      >
        <div 
          className="container">
          <div className="row">

            <div className="col-lg-12">
              <div className="title-inner style">
                <div className="title-group fs-12">
                  <Link className="home fw-6 text-color-3" href={`/`}>
                    Home
                  </Link>
                  <span>Used cars for sale</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container p-1 p-md-3 shadow"
        style={{ marginTop: '-40px', border: '2px solid #f6fcf8' }}
      >
        <Contact user={cookie?.value} />
      </div>

      {/* <Brands /> */}
      
      <Footer1 />
    </>
  );
}
