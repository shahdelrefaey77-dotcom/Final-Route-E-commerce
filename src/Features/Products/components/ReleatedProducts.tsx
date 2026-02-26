'use client'

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faHeart } from "@fortawesome/free-regular-svg-icons";
import { faArrowsRotate, faPlus } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Product } from "../types/Products.types";
import Ratings from "@/components/ui/Ratings";
import { addProductToCart, getLoggedUserCart } from "@/Features/cart/server/cart.action";
import { toast } from "react-toastify";
import { setCartInfo } from "@/Features/cart/store/cart.slice";
import { useAppDispatch } from "@/store/store";

export default function ReleatedProducts({ products }: { products: Product[] }) {

  const dispatch = useAppDispatch()
  const swiperRef = useRef<any>(null);

  const handleAddToCart = async (productId: string) => {
    try {
      const response = await addProductToCart({ productId })

      if (response.status === 'success') {
        toast.success(response.message)
        const cartInfo = await getLoggedUserCart()
        dispatch(setCartInfo(cartInfo));
      }
    } catch {
      toast.error("failed to add product to cart")
    }
  };

  return (
    <section className='py-10'>
      <div className='container mx-auto px-4'>

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-800">
              You May Also <span className="text-emerald-600">Like</span>
            </h2>
          </div>

          {/* Custom Navigation Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {products.map((product) => {

            const {
              _id,
              category,
              title,
              imageCover,
              ratingsAverage,
              ratingsQuantity,
              price,
              priceAfterDiscount,
            } = product;

            const onSale =
              priceAfterDiscount && priceAfterDiscount < price;

            const discountPercentage = onSale
              ? Math.round(((price - priceAfterDiscount!) / price) * 100)
              : 0;

            const finalPrice = onSale ? priceAfterDiscount : price;

            return (
              <SwiperSlide key={_id}>
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">

                  <div className="relative">
                    <img
                      className="w-full h-60 object-contain bg-white"
                      src={imageCover}
                      alt={title}
                    />

                    {onSale && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                          -{discountPercentage}%
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="text-xs text-gray-500 mb-1">
                      {category?.name}
                    </div>

                    <h3 className="font-medium mb-1">
                      <Link className="line-clamp-2" href={`/product/${_id}`}>
                        {title}
                      </Link>
                    </h3>

                    <div className="flex items-center mb-2">
                      <Ratings rating={ratingsAverage} />
                      <span className="text-xs text-gray-500 ml-2">
                        {ratingsAverage} ({ratingsQuantity})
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
                        onClick={() => handleAddToCart(_id)}
                        className="h-10 w-10 rounded-full flex items-center justify-center transition bg-primary-600 text-white hover:bg-primary-700"
                      >
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </section>
  )
}