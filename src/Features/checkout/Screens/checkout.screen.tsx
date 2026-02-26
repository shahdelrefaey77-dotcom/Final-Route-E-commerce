'use client'
import {
  faArrowLeft,
  faBagShopping,
  faBox,
  faReceipt,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { useForm, SubmitHandler } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { shippingAdressSchema, shippingAdressValues } from "../schemas/checkout.schema";
import ShippingForm from "../components/shippingForm";
import PaymentMethod from "../components/PaymentMethod";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { createCashOrder, createOnlineOrder } from "../server/checkout.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { clearCart } from "@/Features/cart/store/cart.slice";
export default function CheckoutScreen() {

const [paymentMethod,setPaymentMethod]=useState<'cash' | 'card'>('cash');

const {cartId}=useAppSelector((state)=>state.cart);
const router=useRouter()

const dispatch = useAppDispatch();

const { 
  register,
  handleSubmit,
  reset,
  formState:{errors}}=useForm({
   defaultValues:{
    details:'',
    phone:'',
    city:''
   } ,
   resolver:zodResolver(shippingAdressSchema),
   mode:"onSubmit",
   reValidateMode:"onChange"
})

 const onSubmit:SubmitHandler<shippingAdressValues>= async(values)=>{
try{
  if(!cartId){
    return;
  }
  if(paymentMethod==='cash'){
    const response=await createCashOrder({
      cartId,
      shippingAddress:values,
    });
console.log(response);
if (response.status === "success") {
  dispatch(clearCart())
  toast.success("Order created successfully");
  reset()
 setTimeout(() => {
   router.push("/orders");
}, 3000);
}
}else{
    const response=await createOnlineOrder({
      cartId,
      shippingAddress:values,
      url:location.origin
    });
    console.log(response)

    if(response.status==="success"){
       dispatch(clearCart())
      toast.success("Redirecting to payment...");
      setTimeout(() => {
        location.href = response.session.url
      }, 3000);
    }
}}catch(error){
  throw error;
}
}


  return(
    <>
      <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link  className="hover:text-primary-600 transition" href="/">
                Home
              </Link>
              <span className="text-gray-300">/</span>
              <Link className="hover:text-primary-600 transition" href="/cart">
                Cart
              </Link>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900 font-medium">Checkout</span>
            </nav>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <span className="bg-gradient-to-br from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/20">
                    <FontAwesomeIcon icon={faReceipt} className="inline" />
                  </span>
                  Complete Your Order
                </h1>
                <p className="text-gray-500 mt-2">
                  Review your items and complete your purchase
                </p>
              </div>

              <Link
                className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-primary-50 transition-all"
                href="/cart"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="inline" />
                Back to Cart
              </Link>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}> 
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* LEFT SIDE */}
              <div className="lg:col-span-2 space-y-6">
                
                  <ShippingForm  register={register} errors={errors}/>
                  <PaymentMethod selected={paymentMethod} changeMethod={setPaymentMethod}/>
             
                
                </div>
               

              {/* RIGHT SIDE */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4">
                  <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <FontAwesomeIcon icon={faBagShopping} className="inline" />
                      Order Summary
                    </h2>
                    <p className="text-primary-100 text-sm mt-1">{" "} item</p>
                  </div>

                  <div className="p-5">
                    <div className="space-y-3 max-h-56 overflow-y-auto mb-5 pr-1">
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                        <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                          <img
                            src="https://ecommerce.routemisr.com/Route-Academy-products/1680403156501-cover.jpeg"
                            alt="Woman Shawl"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            Woman Shawl
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            1 × 149 EGP
                          </p>
                        </div>
                        <p className="text-sm font-bold text-gray-900 shrink-0">
                          149
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl font-bold hover:from-primary-700 hover:to-primary-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20 active:scale-[0.98]"
                    >
                      <FontAwesomeIcon icon={faBox} className="inline" />
                      Place Order
                    </button>
                    <div className="flex items-center justify-center gap-4 mt-4 py-3 border-t border-gray-100">
  <div className="flex items-center gap-1.5 text-xs text-gray-500">
    <FontAwesomeIcon icon={faShieldHalved} className="inline text-green-500" />
    <span>Secure</span>
  </div>

  <div className="w-px h-4 bg-gray-200"></div>

  <div className="flex items-center gap-1.5 text-xs text-gray-500">
    <FontAwesomeIcon icon={faTruck} className="inline text-blue-600" />
    <span>Fast Delivery</span>
  </div>

  <div className="w-px h-4 bg-gray-200"></div>

  <div className="flex items-center gap-1.5 text-xs text-gray-500">
    <FontAwesomeIcon icon={faBox} className="inline text-orange-500" />
    <span>Easy Returns</span>
  </div>
</div>

                  </div>
                </div>
              </div>
              </div>
          </form>
       </div>
    </div>
  </>
);
}
