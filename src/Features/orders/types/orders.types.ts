
export interface shippingAdressValues{ 
    details:string;
    phone:string;
    city:string;
}


export interface OrderCategory {

_id: string;

name: string;

slug: string;

image: string;
}

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface OrderUser{
  
    _id: string;
    
    name: string;
    
    slug: string;
    
    image: string;
}

// Brand
export interface OrderBrand{
  
    _id: string;
    
    name: string;
    
    slug: string;
    
    image: string;
}
// Product in Order
export interface OrderProduct {
subcategory: SubCategory[];
ratingsQuantity: number;
_id: string;
title: string; 
imageCover: string;
category: OrderCategory;
brand: OrderBrand;
ratingsAverage: number;
id: string;
}

export interface OrderCartItem {
count: number;
_id: string;
product: OrderProduct;
price: number;
}

export type PaymentMethodType='cash' | 'card';

export interface Order{
    shippingAddress: shippingAdressValues; 
    taxPrice: number; 
    shippingPrice: number; 
    totalorderPrice: number; 
    paymentMethodType: PaymentMethodType; 
    isPaid: boolean; 
    isDelivered: boolean;
    _id: string;
    user: OrderUser;
    cartItems: OrderCartItem[];
    createdAt: string; updatedAt: string;
    id: number;
    __v: number; 
    paidAt?: string;
}

export type OrdersResponse=Order[];
