import { useStore } from "@/state/store";
import JoditEditor from "jodit-react";
import { useEffect, useMemo, useRef, useState } from "react";


const ProductDescriptioinEditor = ({ customOnChange, data = ""}) => 
{
   const user = useStore((state) => state)

   const [content, setContent] = useState("");
   const editor = useRef(null);
   
   const config =  useMemo(
      () => (
        {
          readonly: false,
          minHeight: 350,
          allowResizeX: true,
          allowResizeY: true
        }
      ), [content]
  )
  
  useEffect(() => 
  {
      user.setAgreement("")
      setContent(data)
  }, [])

  return (

         <>
            <div 
               className="w-full overflow-auto overflow-y-scroll justify-center h-[530px] item-center border border-b-8 border-t-8 border-gray-100"
            >
               <JoditEditor
                  value={user.getDescription()}
                  config={config}
                  onBlur={(newContent) => {
                     console.log("Blur Blur Blur Blur ")
                     setContent(newContent)
                     user.setDescription(newContent)
                     customOnChange && customOnChange(newContent);
                  }}
                  // onChange={(newContent) => 
                  //  {
                  //    console.log("Change Change Change")
                  //    user.setDescription(newContent)
                  //    customOnChange && customOnChange(newContent);
                  //  }
                  // }
                  
               />
            </div>
              
         </>
  );

};

export default ProductDescriptioinEditor;