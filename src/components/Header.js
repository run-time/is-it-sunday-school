"use client";

import React from "react";

import ButtonNext from "@/components/ButtonNext";
import ButtonLast from "@/components/ButtonLast";

const Header = () => {
  return (
    <div className="row justify-center">
      <div className="card text-m">
        <ButtonLast />
      </div>
      <div className="card text-l">
        <a href="https://isitsundayschool.com" className="reload-link"><span className="w-odd">is</span><span className="w-even">it</span><span className="w-odd">sunday</span><span className="w-even">school</span><span className="w-odd">.com</span></a>
      </div>
      <div className="card text-m">
        <ButtonNext />
      </div>
    </div>
  );
};

export default Header;