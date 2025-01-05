"use client";

import React from "react";

import FirebaseReader from "./FirebaseReader";
import Header from "@/components/Header";
import Answer from "@/components/Answer";
import Lesson from "@/components/Lesson";
import Podcast from "@/components/Podcast";

const Page = () => {
  return (
      <div className="page">
        <FirebaseReader />
        <Header />
        <Answer />
        <Lesson />
        <Podcast />
      </div>
  );
};

export default Page;