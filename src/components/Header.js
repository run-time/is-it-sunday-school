"use client";

import React from "react";

import DisplayDate from "./DisplayDate";
import ButtonNext from "@/components/ButtonNext";
import ButtonLast from "@/components/ButtonLast";
import { useAppState } from "@/state/AppStore";

const Header = () => {
  const state = useAppState();
  const hideLastButton = state?.view?.dateKey === state.settings.minSunday;
  const hideNextButton = state?.view?.dateKey === state.settings.maxSunday;
  const hideButtons = !state?.view?.dateKey;

  return (hideButtons) ? null : (
    <div className="row justify-center">
      {!hideLastButton && <div className="card text-m">
        <ButtonLast />
      </div>}
      <div className="card text-l">
        <DisplayDate />
      </div>
      {!hideNextButton && <div className="card text-m">
        <ButtonNext />
      </div>}
    </div>
  );
};

export default Header;