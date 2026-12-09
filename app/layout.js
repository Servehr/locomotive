import { Toaster } from "react-hot-toast";
import "../public/assets/scss/app.scss";
import AutoHubProvider from "@/providers/AutoHubProvider";
// import ConditionalLayout from "./shared/conditionalLayout";


export const metadata = {
  metadataBase: new URL('https://eu2.contabostorage.com'),
  title:     
    "Home || AutoDeal - Car Dealer, Rental & Listing React Nextjs Template",
    description: "AutoDeal - Car Dealer, Rental & Listing React Nextjs Template"  
}


export default function RootLayout({ children }) {

  return (
    <html lang="en" suppressHydrationWarning>
      {/* <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Outfit:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head> */}

      <body 
        suppressHydrationWarning className="body " 
        style={{ transition: "0s" }}
      >
        <Toaster />

        <AutoHubProvider>
            {children}
        </AutoHubProvider>
        
      </body>

    </html>
  );
}