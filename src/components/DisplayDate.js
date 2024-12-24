"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const DisplayDate = () => {
  const state = useAppState();

  return <b>{state.sundayDisplay}</b>;
};

export default DisplayDate;