"use client";

import React from "react";

import Header from "@/components/Header";
import Answer from "@/components/Answer";
import Lesson from "@/components/Lesson";
// import ConferenceTalks from "@/components/ConferenceTalks";
// import NewComponent from "@/components/NewComponent";

const Page = () => {
  return (
    
      <div className="page">
        <Header />
        <Answer />
        <Lesson />
      {/* <div className="row justify-center">
        <div className="card">
          <ConferenceTalks />
        </div>
      </div> */}



      {/* <div className="row justify-center">
        <div className="card">
          <div className="component-design">
            <NewComponent />
          </div>
        </div>
      </div> */}
      </div>

  );
};

export default Page;