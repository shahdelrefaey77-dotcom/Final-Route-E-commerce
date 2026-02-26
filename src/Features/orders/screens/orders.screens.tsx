'use client'
import { faBagShopping, faBox, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { getUserOrders } from "../server/orders.actions";
import OrderCard from "../component/OrderCard";
import { useAppSelector } from "@/store/store";
import { useEffect, useState } from "react";
import { OrdersResponse } from "../types/orders.types";

export default  function OrdersScreen() {

    const {userInfo}=useAppSelector((state)=>state.auth);
    const [orders, setOrders]=useState<null|OrdersResponse>(null)
    if(!userInfo){
        return null;
    }

    useEffect(()=>{
       const fetchOrders=async()=>{
        const response=await getUserOrders({id:userInfo.id!});
        setOrders(response)
       };
       fetchOrders()
    },[]);

    if(!orders || orders.length===0){
        return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
            <div className="max-w-sm text-center">
                <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
        <svg data-prefix="fas" data-icon="box-open" className="svg-inline--fa fa-box-open text-4xl text-gray-400" role="img" viewBox="0 0 640 512" aria-hidden="true">
        <path fill="currentColor" d="M560.3 237.2c10.4 11.8 28.3 14.4 41.8 5.5 14.7-9.8 18.7-29.7 8.9-44.4l-48-72c-2.8-4.2-6.6-7.7-11.1-10.2L351.4 4.7c-19.3-10.7-42.8-10.7-62.2 0L88.8 116c-5.4 3-9.7 7.4-12.6 12.8L27.7 218.7c-12.6 23.4-3.8 52.5 19.6 65.1l33 17.7 0 53.3c0 23 12.4 44.3 32.4 55.7l176 99.7c19.6 11.1 43.5 11.1 63.1 0l176-99.7c20.1-11.4 32.4-32.6 32.4-55.7l0-117.5zm-240-9.8L170.2 144 320.3 60.6 470.4 144 320.3 227.4zm-41.5 50.2l-21.3 46.2-165.8-88.8 25.4-47.2 161.7 89.8z">
        </path></svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">When you place orders, they'll appear here<br/>so you can track them.</p>
        <a className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3.5 px-8 rounded-xl font-semibold transition-all shadow-lg shadow-primary-600/20 w-full sm:w-auto" href="/">
        <svg data-prefix="fas" data-icon="bag-shopping" className="svg-inline--fa fa-bag-shopping" role="img" viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M160 80c0-35.3 28.7-64 64-64s64 28.7 64 64l0 48-128 0 0-48zm-48 48l-64 0c-26.5 0-48 21.5-48 48L0 384c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-208c0-26.5-21.5-48-48-48l-64 0 0-48c0-61.9-50.1-112-112-112S112 18.1 112 80l0 48zm24 48a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm152 24a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z"></path>
        </svg>Start Shopping</a>
        </div>
        </div>)
    }

    
return (
     <>
<div className="container mx-auto px-4 py-8">
    <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link className="hover:text-primary-600 transition" 
            href="/">
                Home
                </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">My Orders</span>
        </nav>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div className="flex items-center gap-4">
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
    <FontAwesomeIcon icon={faBox} className="inline text-2xl text-white"/>

    </div>
    <div>
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Orders</h1>
    <p className="text-gray-500 text-sm mt-0.5">Track and manage your {orders.length}{' '}
         {orders.length === 1 ? "order" : "orders"}</p>
    </div>
</div>
< Link className="self-start sm:self-auto text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-primary-50 transition-all text-sm" href="/">
<FontAwesomeIcon icon={faBagShopping} className="inline text-xs" />
Continue Shopping
</Link>
</div>
</div>
<div className="space-y-4">
{orders.map((order) => <OrderCard key={order.id} orderInfo={order} />)}
</div>
</div>
</>
);}