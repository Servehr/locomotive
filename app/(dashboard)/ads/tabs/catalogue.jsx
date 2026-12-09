"use client"

import React, { useState } from "react";
import ActiveProduct from "./ActiveProduct";
import PendingProduct from "./PendingProduct";
import SoldProduct from "./SoldProduct";
import WishListProduct from "./WishListProduct";
import DraftedProduct from "./DraftedProduct";



export const metadata = {
  title:
    "Product Catalogue || AutoDeal - Car Dealer, Rental & Listing",
  description: "AutoDeal - Car Dealer, Rental & Listing",
};

export default function Catalogue({ user }) 
{
  
  const [activeTabIndex, setActiveTabIndex] = useState(0)
  
  const tabsData = [
    {
      label: "Active",
      content: <ActiveProduct user={user} />
    },    
    {
      label: "Pending",
      content: <PendingProduct user={user}  />
    },    
    {
      label: "Draft",
      content: <DraftedProduct user={user}  />
    },    
    {
      label: "Sold",
      content: <SoldProduct user={user}  />
    },    
    {
      label: "WishList",
      content: <WishListProduct user={user}  />
    },
  ]

  return (
            <>
              <div 
                className="mb-3"
              >
                <div 
                  className="p-4 bg-white"
                  style={{ height: '80px' }}
                >
                  <h3 className="fw-bold">Product Catalogue</h3>
                </div>
                <div 
                  className="flex hstack gap-2 w-100 -mt-n2 overflow-x-scroll overflow-y-hidden px-5"
                  // style={{ height: '50px', backgroundColor: '#86efac' }} 
                >
                      <div 
                            className="flex w-100 mt-1 mb-2 pt-3 gap-3" 
                      >
                        {
                            tabsData.map((tab, index) => {
                                return (
                                          <div
                                            key={index}
                                            className={`cursor-pointer rounded-3 py-3 flex justify-content-left align-items-center border-b-4 px-5 m-auto fw-semibold transition-colors duration-300 fw-bolder border-t-1 ${
                                            index === activeTabIndex
                                              ? "border-primary text-white fw-bold bg-secondary"
                                              : "border border-secondary text-black"
                                            }`}
                                            style={{fontSize:"12px", paddingTop: '15px'}}
                                            onClick={() => setActiveTabIndex(index)}>
                                            {tab.label.toUpperCase()}
                                          </div>
                                        );
                                })
                          }
                </div>
                </div>

              </div>
                      
                <div 
                    className="px-1 mt-3"
                >
                    <div>{tabsData[activeTabIndex].content}</div>
                </div>
                <div className="h-[0px]"></div>
            </>
  );
}
