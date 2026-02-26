import { authReducer , AuthState } from "@/Features/auth/store/auth.slice";
import { cartReducer, CartState } from "@/Features/cart/store/cart.slice";
import { wishlistReducer } from "@/Features/wishlist/store/wishlist.store";
import { configureStore } from "@reduxjs/toolkit";
import { createSlice,PayloadAction } from "@reduxjs/toolkit"
import { useDispatch, useSelector } from "react-redux";
import { WishlistInitialStateType } from "@/Features/wishlist/store/wishlist.store";


export type PreloadedState = {
    auth: AuthState;
    cart: CartState;
    wishlist: WishlistInitialStateType; // ✅ أضفنا wishlist
}

export function createStore(preloadedState:PreloadedState){
    const store=configureStore({
    reducer:{
        auth:authReducer,
        cart: cartReducer,
        wishlist: wishlistReducer
    },

    preloadedState
       
});
return store

}

export type AppStore = ReturnType<typeof createStore>  ;
export type AppState = ReturnType<AppStore["getState"]>;
export type AppDispatche =AppStore['dispatch']
export const useAppSelector =useSelector.withTypes<AppState>();

export const useAppDispatch = useDispatch.withTypes<AppDispatche>()

