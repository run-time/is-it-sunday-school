"use client";

import React from "react";

import FirebaseReader from "./FirebaseReader";
import Header from "@/components/Header";
import Answer from "@/components/Answer";
import Lesson from "@/components/Lesson";
import Podcast from "@/components/Podcast";
import Spacer from "@/components/Spacer";
import NewMode from "@/components/NewMode";
import { useAppState } from "@/state/AppStore";

const Page = () => {
  const state = useAppState();
  const isNewMode = state?.view?.dateKey >= state?.settings?.modeSwitchSunday;

  return (
      <div className="page">
        <FirebaseReader />
        <Header />
        {isNewMode ? (
          <NewMode />
        ) : (
          <>
            <Answer />
            <Spacer />
            <Lesson />
            <Spacer />
            <Podcast />
          </>
        )}
      </div>
  );
};

export default Page;

