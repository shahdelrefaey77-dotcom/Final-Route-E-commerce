'use client';

import {
  faArrowRotateLeft,
  faBolt,
  faCartShopping,
  faHeart,
  faMinus,
  faPlus,
  faShareNodes,
  faShieldHalved,
  faTruckFast,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { Product } from '../../types/Products.types';
import Rating from '@/components/ui/Ratings';
import Link from 'next/link';
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css"




export default function ProductInfo({ product }: { product: Product }){
  const {
    id,
    title,
    description,
    images,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
    quantity,
    brand,
    subcategory,
    category,
  } = product;

  /* ================= PRICE LOGIC ================= */

  const onSale = priceAfterDiscount ? priceAfterDiscount < price:false ;

  const discountPercentage = priceAfterDiscount ? Math.round(((price - priceAfterDiscount!) / price) * 100): 0;

  /* ================= QUANTITY ================= */

  const [count, setCount] = useState(1);

 

const isLowStock = quantity > 0 && quantity <10 ;
  return (
    <section id="product-detail"className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* product imahes - wider layout */}
          <div id="product-images" className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm sticky top-4 p-4">
              <ImageGallery items={images.map((image)=>{
                return{
                  original:image , 
                  thumbnail:image
                }
              })}
              showFullscreenButton={false}
              showNav={false}
              showPlayButton={false}/>
              </div>
            </div>

          {/* product info */}
           <div  id="product-info" className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-sm p-6">

              {/* Category & Brand */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Link
                href={""}
                className="bg-green-50 text-green-700 text-xs px-3 py-1.5 rounded-full hover:bg-green-100 transition"
                 >
                  {category?.name}
                </Link> 
                <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full">
                  {brand?.name}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl lg:text-3xl text-gray-900 font-bold mb-3">
                {title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <Rating rating={ratingsAverage} />
                <span className="text-sm text-gray-600">
                  {ratingsAverage} ({ratingsQuantity}  reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <span className="text-3xl font-bold text-gray-900">
                  {priceAfterDiscount || price} EGP
                </span>

                {onSale && (
                  <>
                    <span className="text-lg line-through text-gray-400">
                      {price} EGP
                    </span>
                    <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                      Save {discountPercentage}%
                    </span>
                  </>
                )}
              </div>

              {/* Stock */}
<div className="flex items-center gap-2 mb-6">
  {quantity > 0 ? (
    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-sm text-green-700">
      {/* Indicator dot */}
      <span
        className={`w-2 h-2 rounded-full ${
          isLowStock ? "bg-yellow-600" : "bg-green-500"
        }`}
      ></span>
      {/* Stock text */}
      {isLowStock ? `Only ${quantity} left - Order soon!` : "In Stock"}
    </span>
  ) : (
    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 text-sm text-red-700">
      {/* Red dot for out of stock */}
      <span className="w-2 h-2 rounded-full bg-red-600"></span>
      Out of Stock
    </span>
  )}
</div>


              {/* Description */}
              <div className="border-t border-gray-100 pt-5 mb-6">
                <p className="text-gray-600 leading-relaxed">{description}</p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">

                    <button
                     id="decrease"
                     onClick={()=>{setCount(count-1)}}
                      disabled={count === 1}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-green-600 disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faMinus} />
                    </button>

                    <input
                      type="number"
                      min="1"
                      max={quantity}
                      value={count}
                      onChange={(e)=>{setCount(+e.target.value)}}
                      className="w-16 text-center border-0 focus:ring-0 focus:outline-none text-lg font-medium "
                      style={{ MozAppearance: "textfield", WebkitAppearance: "none" }}

                    />

                    <button
                      disabled={count === quantity}

                      onClick={()=>{setCount(count+1)}}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-green-600 disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faPlus} />
                    </button>

                  </div>

                  <span className="text-sm text-gray-500">
                    {quantity} available
                  </span>
                </div>
              </div>

              {/* Total Price */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 ">
                <div className='flex justify-between items-center '>
                <span className='text-gray-600'>Total Price:</span>
                <span className="text-2xl font-bold text-green-600">
                  {count * (priceAfterDiscount || price)} EGP
                </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button className="flex-1 bg-primary-600 text-white py-3.5 rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faCartShopping} />
                  Add to Cart
                </button>

                <button className="flex-1 bg-gray-900 text-white py-3.5 rounded-xl hover:bg-gray-800 transition flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faBolt} />
                  Buy Now
                </button>
              </div>

              {/* Extra Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

  <div className="flex items-center gap-3">
    <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
      <FontAwesomeIcon icon={faTruckFast} />
    </div>
    <span className="text-sm">Free Delivery</span>
  </div>

  <div className="flex items-center gap-3">
    <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
      <FontAwesomeIcon icon={faArrowRotateLeft} />
    </div>
    <span className="text-sm">30 Days Return</span>
  </div>

  <div className="flex items-center gap-3">
    <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
      <FontAwesomeIcon icon={faShieldHalved} />
    </div>
    <span className="text-sm">Secure Payment</span>
  </div>

</div>

                </div>
              </div>
            </div>
          </div>

    </section>
  );
}
