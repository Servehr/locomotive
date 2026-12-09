"use client";
import React from "react";
import Link from "next/link";
import { blogPages, homepages, listingPages, otherPages } from "@/data/menu";
import { usePathname } from "next/navigation";

export default function Nav() 
{

  const pathname = usePathname();

  const isActive = (menus) => {
    let active = false;

    menus.forEach((elm) => {
      if (elm.links) {
        elm.links.forEach((elm2) => {
          if (elm2.href.split("/")[1] == pathname.split("/")[1]) {
            active = true;
          }
        });
      } else {
        if (elm.href.split("/")[1] == pathname.split("/")[1]) {
          active = true;
        }
      }
    });
    return active;
  };
  return (
    <>
      <li className={"" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`/`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>Home</Link>
      </li>
      <li className={"EBook" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`https://books.autohub.africa/maceo`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>Modern Automotive CEO eBOOK</Link>
      </li>
      <li className={"about" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`/about`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>About Us</Link>
      </li>                
      <li className={"dealers" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`/dealers`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>Dealers</Link>
      </li>               
      {/* <li className={"rent" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`/rent`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>Rent A Car</Link>
      </li>                */}
      {/* <li className={"buy" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`/buy`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>Buy A Car</Link>
      </li> */}
      <li className={"maceos" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`https://academy.autohub.africa/`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>MACEOS Academy</Link>
      </li> 
      <li className={"contact-us" == pathname.split("/")[1] ? "current" : ""}>
        <Link href={`/contact-us`} style={{ fontSize: '15px', color: 'white', fontWeight: 'bold' }}>Contact</Link>
      </li>  
    </>
  );
}
