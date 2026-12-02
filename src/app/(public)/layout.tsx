import React from "react";
import Header from "@/components/Header";
import type { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren<unknown>) => {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
};

export default Layout;
