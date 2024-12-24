"use client";

import React from "react";

import DisplayDate from "./DisplayDate";
import ButtonNext from "@/components/ButtonNext";
import ButtonLast from "@/components/ButtonLast";
import { useAppState } from "@/state/AppStore";

const Header = () => {
  const state = useAppState();
  const hideLastButton = state.dateKey === state.minSunday;
  const hideNextButton = state.dateKey === state.maxSunday;

  return (
    <div className="row justify-center">
      {!hideLastButton && <div className="card text-m">
        <ButtonLast />
      </div>}
      <div className="card text-l">
        <a href="https://isitsundayschool.com"><DisplayDate /></a>
      </div>
      {!hideNextButton && <div className="card text-m">
        <ButtonNext />
      </div>}
    </div>
  );
};

export default Header;