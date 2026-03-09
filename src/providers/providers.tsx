"use client";

import { Provider } from "react-redux";
import { Slide, ToastContainer } from "react-toastify";
import { AppStore, createStore, PreloadedState } from "../store/store";
import { useRef } from "react";

type ProvidersProps = {
  children: React.ReactNode;
  preloadedState: PreloadedState;
};
export default function Providers({ children, preloadedState }: ProvidersProps) {
  const storeRef = useRef <null | AppStore>(null); 

  if (!storeRef.current) {
    storeRef.current = createStore(preloadedState);
  }
  const store = storeRef.current;
  return <>

    <Provider store={storeRef.current}>
      {children}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />
    </Provider>
  </>

}