'use client'
import { useState } from "react";
import Link from "next/link";
import { faTrash, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CartItem as CartItemType } from "../types/cart.types";
import swal from "sweetalert2"
import { removeProductFromCart, updateProductQuantity } from "../server/cart.action";
import { toast } from "react-toastify";
import { useAppDispatch } from "@/store/store";
import { removeProduct, setCartInfo } from "../store/cart.slice";




export default function CartItem({ info }: { info: CartItemType }) {
  const { _id, count, price, product } = info;
  const {brand, category, imageCover,quantity, title,id } = product;
  const [open, setOpen] = useState(false);
  const dispatch =useAppDispatch()

  const [showModal, setShowModal] = useState(false);

  const handleRemove = async () => {
  const result=  await swal.fire({
  
  html: `
    <div class="text-center py-2">
      <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
        <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-2">Remove Item?</h3>
      <p class="text-gray-500 text-sm">
        Remove <span class="font-semibold text-gray-700">${title.slice(0,40)}${title.length>40 ? "...":" "}</span> from your cart?
      </p>
    </div>
  `,
showConfirmButton: true,
  showCancelButton: true,
  confirmButtonText: "Remove",
  cancelButtonText: "Cancel",
  buttonsStyling:false,
  customClass:{
  popup:'rounded-2xl shadow-2xl border-0 p-0',
  htmlContainer:'p-6 m-0',
  confirmButton:'bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200',
  cancelButton:'bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-colors duration-200',
  actions :'px-6 pb-6 pt-0 gap-3 flex-row-reverse'
  }
});

  if(result.isConfirmed){
    dispatch(removeProduct({id}))
    const response=await removeProductFromCart(id)
    toast.success("product removed from cart Successfully ")
  }
};
  
const handleUpdate = async (newCount: number) => {
  if (newCount < 1) return;

  try {
    const response = await updateProductQuantity(id, newCount);

    dispatch(setCartInfo(response));
  } catch (error) {
    toast.error("Failed to update quantity");
  }
};


  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
        <div className="flex gap-4 sm:gap-6">
          <Link href={`/product/${id}`} className="relative shrink-0 group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-gray-50 p-3 border border-gray-100 overflow-hidden">
              <img
                alt={title}
                src={imageCover}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </Link>

          <div className="flex-1 min-w-0 flex flex-col">
            <div className="mb-3">
              <Link href={`/product/${id}`} className="group/title">
                <h3 className="font-semibold text-gray-900 group-hover/title:text-primary-600 transition-colors leading-relaxed text-base sm:text-lg">
                  {title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-block px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
                  {category.name}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500">SKU: {_id.slice(-6).toUpperCase()}</span>
              </div>
            </div>

            <div className="mb-4">
              <span className="text-primary-600 font-bold text-lg">{price} EGP</span>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                <button
                  disabled={count <= 1}
                  aria-label="Decrease quantity"
                  className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-700 disabled:opacity-40 transition-all"
                  onClick={()=>{
                    handleUpdate(count-1)
                  }}
                >
                  <FontAwesomeIcon icon={faMinus} className="inline text-xs" />
                </button>
                <span className="w-12 text-center font-bold text-gray-900">{count}</span>
                <button 
                 onClick={()=>{
                    handleUpdate(count+1)
                  }}
                className="h-8 w-8 rounded-lg bg-primary-600 shadow-sm flex items-center justify-center text-white hover:bg-primary-700 transition-all"
                aria-label="increase quantity "
                disabled={count==quantity}>
                  <FontAwesomeIcon icon={faPlus} className="inline text-xs" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-0.5">Total</p>
                  <p className="text-xl font-bold text-gray-900">
                    {price * count} <span className="text-sm font-medium text-gray-400">EGP</span>
                  </p>
                </div>

                <button
  className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 flex items-center justify-center transition-all duration-200"
  title="Remove item"
  aria-label="Remove From Cart"
  onClick={handleRemove}
>
  <FontAwesomeIcon icon={faTrash} className="inline text-xs" />
</button>

              </div>
            </div>
          </div>
        </div>
      </div>


    
    </>
  );}
