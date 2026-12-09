"use client";
import { blogPages, homepages, listingPages, otherPages } from "@/data/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import './header.css';
import { useStore } from "@/state/store";
import AdminSidebar from "../dashboard/AdminSidebar";

export default function MobileNavForAdmin() 
{
  const userInfo = useStore((state) => state)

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

  const handleActive1 = (event) => {
    const dropdown = event.currentTarget.closest(".dropdown2.parent-menu-1");
    const allDropdowns = document.querySelectorAll(".dropdown2.parent-menu-1");
    if (dropdown) {
      const ulElement = dropdown.querySelector("ul");
      if (dropdown.classList.contains("open")) {
        dropdown.classList.remove("open");

        if (ulElement) {
          ulElement.style.height = `0px`;
          ulElement.style.padding = "0px 20px";
        }
      } else {
        dropdown.classList.add("open");

        if (ulElement) {
          ulElement.style.height = `${ulElement.scrollHeight + 30}px`;
          ulElement.style.padding = "15px 20px";
        }
        allDropdowns.forEach((elm) => {
          if (elm !== dropdown) {
            elm.classList.remove("open");
            const ulElement2 = elm.querySelector("ul");
            if (ulElement2) {
              ulElement2.style.height = `0px`;
              ulElement2.style.padding = "0px 20px";
            }
          }
        });
      }
    }
  };
  const handleActive2 = (event) => {
    const dropdown = event.currentTarget.closest(
      ".dropdown2:not(.parent-menu-1)"
    );
    if (dropdown) {
      const ulElement = dropdown.querySelector("ul");
      if (dropdown.classList.contains("open")) {
        dropdown.classList.remove("open");

        if (ulElement) ulElement.style.height = `0px`;
        ulElement.style.padding = "0px 20px";
      } else {
        dropdown.classList.add("open");

        if (ulElement)
          ulElement.style.height = `${ulElement.scrollHeight + 30}px`;
        ulElement.style.padding = "15px 20px";
      }
    }
    const parentElement = dropdown.closest(".dropdown2.parent-menu-1");
    const ulElement2 = parentElement.querySelector("ul");
    ulElement2.style.height = `auto`;
  };
  useEffect(() => {
    document.body.classList.remove("mobile-menu-visible");
  }, [pathname]);

  return (
    <>
      {/* <div 
        className="row pt-4"        
      >
        <AdminSidebar /> 
      </div> */}

      <AdminSidebar /> 
      

      <div 
        className="menu-outer mt-4"
      >
        <div
          className="navbar-collapse collapse clearfix"
          id="navbarSupportedContent"
        >
          <ul 
            className="navigation clearfix"
          >
            <li className={` ${"" == pathname.split("/")[1] ? "current" : ""}`}>
              <Link className="open-space" href={`/`} style={{ fontSize: '15px', fontWeight: 'bold' }}>Home</Link>
            </li>
            <li className={"EBook" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`https://books.autohub.africa/maceo`} style={{ fontSize: '15px', fontWeight: 'bold' }}>Modern Automotive CEO eBOOK</Link>
            </li>
            <li className={"about" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`/about`} style={{ fontSize: '15px', fontWeight: 'bold' }}>About Us</Link>
            </li>                
            <li className={"dealers" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`/dealers`} style={{ fontSize: '15px', fontWeight: 'bold' }}>Dealers</Link>
            </li>               
            {/* <li className={"rent" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`/rent`} style={{ fontSize: '15px', fontWeight: 'bold' }}>Rent A Car</Link>
            </li>                */}
            {/* <li className={"buy" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`/buy`} style={{ fontSize: '15px', fontWeight: 'bold' }}>Buy A Car</Link>
            </li> */}
            <li className={"maceos" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`https://academy.autohub.africa/`} style={{ fontSize: '15px', fontWeight: 'bold' }}>MACEOS Academy</Link>
            </li> 
            <li className={"contact-us" == pathname.split("/")[1] ? "current" : ""}>
              <Link className="open-space" href={`/contact-us`} style={{ fontSize: '15px', fontWeight: 'bold' }}>Contact</Link>
            </li>
          </ul>

        </div>
      </div>
    </>
  );
}
