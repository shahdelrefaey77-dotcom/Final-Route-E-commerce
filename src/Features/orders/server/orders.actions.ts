'use server';

import axios, { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";
import { OrdersResponse } from "../types/orders.types";

export async function getUserOrders({id}: {id: string}):Promise<OrdersResponse>{
    

    const cookieStore=await cookies();
    const token=cookieStore.get("token")?.value;

    if(!token){
        throw new Error("Authentication error");
        
    }

    try{
        const options:AxiosRequestConfig={
      url:  `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,
        method:"GET"
    };
    const {data}=await axios.request(options);
    return data;
}catch(error){
    throw error;    }

}