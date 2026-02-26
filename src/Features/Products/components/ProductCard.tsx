'use client'
import { faEye, faHeart } from "@fortawesome/free-regular-svg-icons";
import { faArrowsRotate, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { Product } from "../types/Products.types";
import Ratings from "@/components/ui/Ratings";
import { addProductToCart, getLoggedUserCart } from "@/Features/cart/server/cart.action";
import { toast } from "react-toastify";
import { setCartInfo } from "@/Features/cart/store/cart.slice";
import { useAppDispatch } from "@/store/store";

export default function ProductCard({ info }: { info: Product }) {
  const {
    id,
    category,
    title,
    imageCover,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
  } = info;

  const dispatch =useAppDispatch()
  const onSale =
    priceAfterDiscount && priceAfterDiscount < price ? true : false;

  const discountPercentage = onSale
    ? Math.round(((price - priceAfterDiscount!) / price) * 100)
    : 0;

  const finalPrice = onSale ? priceAfterDiscount : price;

  const handleAddToCart = async () =>{
    try{

      const response = await addProductToCart({productId:id})

      console.log(response)

      if(response.status === 'success'){

        toast.success(response.message)

        const cartInfo = await getLoggedUserCart()

        dispatch(setCartInfo(cartInfo));
      }
    } catch(error){
        toast.error("failed to add product to cart")
    }
  };

  return (
    <>
      <div
        id="product-card"
        className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
      >
        {/* Image Section */}
        <div className="relative">
          <img
            className="w-full h-60 object-contain bg-white"
            src={imageCover}
            alt={title}
          />

          {/* Discount Badge */}
          {onSale && (
            <div className="absolute top-3 left-3">
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                -{discountPercentage}%
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col space-y-2">
            <button
              className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition shadow-sm text-gray-600 hover:text-red-500"
              title="Add to wishlist"
            >
              <FontAwesomeIcon icon={faHeart} />
            </button>

            <button className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-600 shadow-sm">
              <FontAwesomeIcon icon={faArrowsRotate} />
            </button>

            <Link
              href={`/product/${id}`}
              className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-600 shadow-sm"
            >
              <FontAwesomeIcon icon={faEye} />
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="text-xs text-gray-500 mb-1">
            {category?.name}
          </div>

          <h3 className="font-medium mb-1 cursor-pointer">
            <Link className="line-clamp-2" href={`/product/${id}`}>
              {title}
            </Link>
          </h3>

          <div className="flex items-center mb-2">
            <div className="flex text-yellow-400 mr-2">
                <Ratings rating={ratingsAverage}/>
            </div>
            <span className="text-xs text-gray-500">
              {ratingsAverage} ({ratingsQuantity} reviews)
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-green-600">
                {finalPrice} EGP
              </span>

              {onSale && (
                <span className="text-sm line-through ml-2 text-gray-500">
                  {price} EGP
                </span>
              )}
            </div>

            <button 
            className="h-10 w-10 rounded-full flex items-center justify-center transition bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-70"
            onClick={handleAddToCart}>
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
