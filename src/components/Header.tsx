"use client";

import React from "react";
import ButtonNext from "@/components/ButtonNext";
import ButtonLast from "@/components/ButtonLast";

const Header = () => {
  function handleLastClick() {
    console.log("Last Button clicked!");
  }

  function handleNextClick() {
    console.log("Next Button clicked!");
  }

  return (
    <div className="row justify-center">
      <div className="card text-m">
        <ButtonLast onClick={handleLastClick} />
      </div>
      <div className="card text-l">
        <a href="https://isitsundayschool.com" className="reload-link">isitsundayschool.com</a>
      </div>
      <div className="card text-m">
        <ButtonNext onClick={handleNextClick} />
      </div>
    </div>
  );
};

export default Header;