"use client";

import { Toaster } from "react-hot-toast";

export function Providers({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: "8px",
            border: "1px solid rgba(15, 23, 42, 0.08)",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.14)",
          },
          success: {
            iconTheme: {
              primary: "#047857",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </>
  );
}
