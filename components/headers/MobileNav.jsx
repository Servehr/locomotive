"use client";
import { blogPages, homepages, listingPages, otherPages } from "@/data/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import './header.css'

export default function MobileNav() {

  const [isHomeHovered, setIsHomeHovered] = useState(false)
  const [isMaceosHovered, setIsMaceosHovered] = useState(false)
  const [IsAboutHovered, setIsAboutHovered] = useState(false)
  const [isDealerHovered, setIsDealerHovered] = useState(false)
  const [isRentHovered, setIsRentHovered] = useState(false)
  const [isBuyHovered, setIsBuyHovered] = useState(false)
  const [isAcademyHovered, setIsAcademyHovered] = useState(false)
  const [isContactHovered, setIsContactHovered] = useState(false)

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

  
  const homveHoverStyle = {
    color:  isHomeHovered ? '#c1eb4e' : '#fff',
    fontWeight: isHomeHovered? 'bold' : '',
    fontSize: isHomeHovered? '14px' : '14px'
  }

  const maceosHoverStyle = {
    color:  isMaceosHovered ? '#c1eb4e' : '#fff',
    fontWeight: isMaceosHovered? 'bold' : '',
    fontSize: isMaceosHovered? '14px' : '14px'
  }

  const aboutHoverStyle = {
    color:  IsAboutHovered ? '#c1eb4e' : '#fff',
    fontWeight: IsAboutHovered? 'bold' : '',
    fontSize: IsAboutHovered? '14px' : '14px'
  }

    const dealerHoverStyle = {
    color:  isDealerHovered ? '#c1eb4e' : '#fff',
    fontWeight: isDealerHovered? 'bold' : '',
    fontSize: isDealerHovered? '14px' : '14px'
  }

  const rentHoverStyle = {
    color:  isRentHovered ? '#c1eb4e' : '#fff',
    fontWeight: isRentHovered? 'bold' : '',
    fontSize: isRentHovered? '14px' : '14px'
  }

    const buyHoverStyle = {
    color:  isBuyHovered ? '#c1eb4e' : '#fff',
    fontWeight: isBuyHovered? 'bold' : '',
    fontSize: isBuyHovered? '14px' : '14px'
  }

  const academyHoverStyle = {
    color:  isAcademyHovered ? '#c1eb4e' : '#fff',
    fontWeight: isAcademyHovered? 'bold' : '',
    fontSize: isAcademyHovered? '14px' : '14px'
  }

  const contactHoverStyle = {
    color:  isContactHovered ? '#c1eb4e' : '#fff',
    fontWeight: isContactHovered? 'bold' : '',
    fontSize: isContactHovered? '14px' : '14px'
  }

  return (
    <div className="menu-outer mt-4">
      <div
        className="navbar-collapse collapse clearfix"
        id="navbarSupportedContent"
      >
        <ul 
          className="navigation clearfix"
        >
          <li className={` ${"" == pathname.split("/")[1] ? "current" : ""}`}>
            <Link 
              className="" 
              href={`/`}              
              style={homveHoverStyle}
              onMouseEnter={
                () => setIsHomeHovered(true)
              }
              onMouseLeave={
                () => setIsHomeHovered(false)
              }
            >
              Home
            </Link>
          </li>
          <li 
            className={"EBook" == pathname.split("/")[1] ? "current" : ""}
          >
            <Link 
              href={`https://books.autohub.africa/maceo`}              
              style={maceosHoverStyle}
              onMouseEnter={
                () => setIsMaceosHovered(true)
              }
              onMouseLeave={
                () => setIsMaceosHovered(false)
              }
            >
              Modern Automotive CEO eBOOK
            </Link>
          </li>
          <li 
            className={"about" == pathname.split("/")[1] ? "current" : ""}
          >
            <Link 
              href={`/about`}              
              style={aboutHoverStyle}
              onMouseEnter={
                () => setIsAboutHovered(true)
              }
              onMouseLeave={
                () => setIsAboutHovered(false)
              }
            >
              About Us
            </Link>
          </li>                
          <li className={"dealers" == pathname.split("/")[1] ? "current" : ""}>
            <Link 
              href={`/dealers`}              
              style={dealerHoverStyle}
              onMouseEnter={
                () => setIsDealerHovered(true)
              }
              onMouseLeave={
                () => setIsDealerHovered(false)
              }
            >
              Dealers
            </Link>
          </li>               
          {/* <li className={"rent" == pathname.split("/")[1] ? "current" : ""}>
            <Link 
              href={`/rent`}               
              style={rentHoverStyle}
              onMouseEnter={
                () => setIsRentHovered(true)
              }
              onMouseLeave={
                () => setIsRentHovered(false)
              }
            >
              Rent A Car
            </Link>
          </li> */}
          {/* <li className={"buy" == pathname.split("/")[1] ? "current" : ""}>
            <Link 
              href={`/buy`}              
              style={buyHoverStyle}
              onMouseEnter={
                () => setIsBuyHovered(true)
              }
              onMouseLeave={
                () => setIsBuyHovered(false)
              }
            >
              Buy A Car
            </Link>
          </li> */}
          <li className={"maceos" == pathname.split("/")[1] ? "current" : ""}>
            <Link 
              href={`https://academy.autohub.africa/`}              
              style={academyHoverStyle}
              onMouseEnter={
                () => setIsAcademyHovered(true)
              }
              onMouseLeave={
                () => setIsAcademyHovered(false)
              }
            >
              MACEOS Academy
            </Link>
          </li> 
          <li className={"contact-us" == pathname.split("/")[1] ? "current" : ""}>
            <Link 
              className="home-text" href={`/contact-us`} 
              style={contactHoverStyle}
              onMouseEnter={
                () => setIsContactHovered(true)
              }
              onMouseLeave={
                () => setIsContactHovered(false)
              }
            >
              Contact
            </Link>
          </li>
        </ul>

      </div>
    </div>
  );
}
