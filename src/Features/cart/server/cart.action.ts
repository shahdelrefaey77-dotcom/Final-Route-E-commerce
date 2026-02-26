'use server';

import axios, { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";
import { CartResponse } from "../types/cart.types";

export async function addProductToCart({productId}:{productId:string}){
    const cookieStore= await cookies();
    const token =cookieStore.get('token')?.value || null ;
    if(!token){
throw new Error("Authentication Error");
    }
    try {
    const options: AxiosRequestConfig = {
      url: 'https://ecommerce.routemisr.com/api/v1/cart',
      method: "POST",
      headers: {
        token
      },
      data: {
        productId
      }
    }; 

    const {data}=await axios.request(options);
    return data
} 

catch (error) {
throw(error);  }

}

export async function getLoggedUserCart() : Promise<CartResponse> {
      const cookieStore= await cookies();
    const token =cookieStore.get('token')?.value || null ;
     if(!token){
throw new Error("Authentication Error");
    }
    try{
          const options: AxiosRequestConfig = {
      url: 'https://ecommerce.routemisr.com/api/v1/cart',
      method: "GET",
      headers: {
        token
      },
   
    }; 
    const {data}=await axios.request(options);
    return data
    } catch (error){
        throw error ;
    }

    
}

export async function removeProductFromCart(productId:string):Promise<CartResponse>{
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || null;

  if (!token) {
    throw new Error("Authentication Error");
  }

  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/cart/${productId}`, // مهم تحط id هنا
      method: "DELETE",
      headers: { token },
    };

    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    throw error;
  }
}

export async function updateProductQuantity(productId: string, count: number) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || null;

  if (!token) {
    throw new Error("Authentication Error");
  }

  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      method: "PUT",
      headers: { token },
      data: {
        count: count,   // ← دي أهم حاجة كانت ناقصة
      },
    };

    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    throw error;
  }
}
