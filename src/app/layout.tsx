import "../style/globals.css";
import type { ReactNode } from "react";
import NavBar from "@/components/shared/NavBar";
import Footer from "@/components/shared/Footer";
import  "@fortawesome/fontawesome-svg-core/styles";
import {Exo } from "next/font/google";
import logo from "@/assets/mini-logo.png"
import Providers from "@/components/providers/providers";
import { verifyToken } from "@/Features/auth/server/auth.actions";
import { getLoggedUserCart } from "@/Features/cart/server/cart.action";
import { CartState } from "@/Features/cart/store/cart.slice";
import { WishlistInitialStateType } from "@/Features/wishlist/store/wishlist.store";
import { getLoggedUserWishlist } from "@/Features/wishlist/server/wishlist.actions";
const exo = Exo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: "--font-exo"
})

export default async function RouteLayout({ children }: { children: ReactNode }) {

  let cartState: CartState = {
    cartId: "",
    numOfCartItems: 0,
    totalCartPrice: 0,
    products: [],
    error: "",
    isLoading: false,
  };

  let wishlistState: WishlistInitialStateType = {
    wishlistProducts: [],
    wishlistCount: 0,
    isLoading: false,
    error: null,
  };

  const response = await verifyToken()
  if (response.isAuthenticated) {
    try {
      const cartResponse = await getLoggedUserCart();
      cartState = {
        cartId: cartResponse.cartId,
        numOfCartItems: cartResponse.numOfCartItems,
        products: cartResponse.data.products,
        totalCartPrice: cartResponse.data.totalCartPrice,
        error: "",
        isLoading: false,
      };
    } catch (error) {

    }

    try {
      const wishlistResponse = await getLoggedUserWishlist();
      wishlistState = {
        wishlistProducts: wishlistResponse.data,
        wishlistCount: wishlistResponse.count,
        isLoading: false,
        error: null,
      };
    } catch (error) {

    }
  }


  return <html lang="en">
    <head>

      <title>FreshCart</title>

    


    </head>
    <body className={` ${exo.className}`}>
      <head>
  <link rel="icon" href={logo.src} />
  <title>FreshCart</title>
</head>
      <Providers preloadedState={{ auth: response, cart: cartState, wishlist: wishlistState }}>
        <NavBar />
        {children}
        <Footer />
      </Providers>
    </body>
  </html>
}