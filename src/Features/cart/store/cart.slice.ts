import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, CartResponse } from "../types/cart.types";

export interface CartState{
        numOfCartItems: number,
        cartId: string | null,
        products:CartItem[],
        totalCartPrice:number,
         isLoading:boolean , 
         error: string |null

}
const initialState:CartState={
    numOfCartItems: 0,
    cartId: null,
    products:[],
    totalCartPrice: 0,
    isLoading: false,
    error : null

}

const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:{
        setCartInfo :function(state,action:PayloadAction<CartResponse>){
            state.cartId=action.payload.cartId;
            state.numOfCartItems =action.payload.numOfCartItems;
            state.products = action.payload.data.products;
            state.totalCartPrice=action.payload.data.totalCartPrice;
        },
        removeProduct:function(state,action:PayloadAction<{id:string}>){
            const productId = action.payload.id;
            const removedProduct = state.products.find((item)=>item.product.id===productId);
            if(removedProduct){
             state.products = state.products.filter(
  (product) => product.product.id !== productId
);

             state.numOfCartItems=state.products.length;
             state.totalCartPrice-=removedProduct.price * removedProduct.count

            }
        },
        clearCart:function(state){
            state.cartId=null;
            state.numOfCartItems=0;
            state.products=[];
            state.totalCartPrice=0;
        },

        addToCart: (state, action: PayloadAction<CartItem>) => {
    const newItem = action.payload;

    // لو المنتج موجود أصلاً في الكارت، نزود الكمية
    const existing = state.products.find(
        (item) => item.product.id === newItem.product.id
    );

    if (existing) {
        existing.count += newItem.count;
        existing.price += newItem.price;
    } else {
        state.products.push(newItem);
    }

    // تحديث العدد الكلي والسعر الكلي
    state.numOfCartItems = state.products.reduce((acc, item) => acc + item.count, 0);
    state.totalCartPrice = state.products.reduce((acc, item) => acc + item.price * item.count, 0);
}
    }
});

export const cartReducer =cartSlice.reducer;

export const {addToCart, setCartInfo, removeProduct , clearCart}=cartSlice.actions;