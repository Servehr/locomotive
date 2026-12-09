import { carListings2 } from "@/data/cars";
import currencyFormatter from "@/util/currency-formatter";
import Image from "next/image";
import React from "react";

export default function Recommended({recommend }) 
{
  return (
    <div 
      className="listing-recommended mb-30"
    >
      {
        recommend?.map((product, i) => (
        <div key={i} className="item flex">
          <div className="image">
            <Image
              className="lazyload"
              alt="image"
              src={product?.face_image}
              width={450}
              height={338}
            />
          </div>
          <div className="content">
            <h6>
              <a href="#">{product?.title}</a>
            </h6>
            <p className="fs-14 fw-7 text-color-2 font-1">
              {currencyFormatter(product?.price)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
