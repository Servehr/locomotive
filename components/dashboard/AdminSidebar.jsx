"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/state/store";
import '../component.css'
import './../component.css'
// import '../headers/header.css'


export default function AdminSidebar() 
{
  const router = useRouter()
  const userInfo = useStore((state) => state)

  const [firstName] = useState(userInfo.getFirstname())
  const [surname] = useState(userInfo.getSurname())

  useEffect(() => 
  {
    
  }, [])

  useEffect(() => {
    // Function to open the dashboard
    const openDashboard = () => {
      document.querySelector(".sidebar-dashboard").classList.add("active");
      document.querySelector(".dashboard-overlay").classList.add("active");
    };

    // Function to close the dashboard
    const closeDashboard = () => {
      document.querySelector(".sidebar-dashboard").classList.remove("active");
      document.querySelector(".dashboard-overlay").classList.remove("active");
    };

    // Adding event listeners
    const openButton = document.querySelector(".dashboard-toggle");
    const overlay = document.querySelector(".dashboard-overlay");

    openButton?.addEventListener("click", openDashboard);
    overlay?.addEventListener("click", closeDashboard);

    // Cleanup: Remove event listeners on component unmount
    return () => {
      openButton?.removeEventListener("click", openDashboard);
      overlay?.removeEventListener("click", closeDashboard);
    };
  }, []);

  const pathname = usePathname();
  return (
    <>
      <aside 
        className="sidebar-"
        style={{ width: '286px' }}
      >

        <div 
          className="db-content db-list-menu"
        >          
          <div 
            className="row"
          >
            <nav 
              className="nav flex-column text-black fs-6 pe-3" 
              style={{ width: '240px' }}
            >
              <Link href="/dashboard" className="nav-link active open-space" aria-current="page" style={{ color: '#fff' }}>Dashboard</Link>
              <Link href="/my-listing" className="nav-link open-space" style={{ color: '#fff' }}>My Listing</Link>
              <Link href="/ads" className="nav-link open-space" style={{ color: '#fff' }}>Ads</Link>
              <Link href="/slider" className="nav-link open-space" aria-disabled="true" style={{ color: '#fff' }}>Slider</Link>
              <Link href="/message" className="nav-link open-space" aria-disabled="true" style={{ color: '#fff' }}>Message</Link>
              <Link href="/profile" className="nav-link open-space" aria-disabled="true" style={{ color: '#fff' }}>Profile</Link>
              <Link href="/change-password" className="nav-link open-space" aria-disabled="true" style={{ color: '#fff' }}>Change Password</Link>
            </nav>

          </div>
        </div>

      </aside>
    </>
  );
}
