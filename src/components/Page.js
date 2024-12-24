"use client";

import React, { useEffect } from "react";
import { useAppDispatch } from "@/state/AppStore";

import Header from "@/components/Header";
import Answer from "@/components/Answer";
import Lesson from "@/components/Lesson";

import { getNextSunday } from "@/util/dateHelpers";

const Page = () => {
  const calcNextSunday = getNextSunday();

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch({ type: "INITIAL_LOAD", payload: { key: calcNextSunday } });
  }, []);


  return (
      <div className="page">
        <Header />
        <Answer />
        <Lesson />
      </div>

  );
};

export default Page;