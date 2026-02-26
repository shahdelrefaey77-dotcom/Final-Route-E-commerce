'use client';
import {AppStore, createStore ,PreloadedState} from "@/store/store";
import { ReactNode, useRef } from "react";
import { Provider} from "react-redux";
import {ToastContainer,Bounce} from "react-toastify";

type ProviderProps={
    children:ReactNode;
    preloadedState:PreloadedState
};

export default function Providers({children ,preloadedState}: ProviderProps) {

  const storeRef = useRef<null|AppStore>(null)

  if(!storeRef.current){
    storeRef.current=createStore(preloadedState)
  }
  


  return (
    <>
    <Provider store={storeRef.current}>
   {children}
    <ToastContainer
       position="top-right"
       autoClose={5000}
       hideProgressBar={false}
       newestOnTop={false}
       closeOnClick={true}
       rtl={false}
       pauseOnFocusLoss
       draggable
       pauseOnHover
       theme="light"
       transition={Bounce}/>
    </Provider>
    </>
  );
}