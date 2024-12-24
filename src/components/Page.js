"use client";

import React, { useEffect } from "react";
import { useAppDispatch } from "@/state/AppStore";
import Header from "@/components/Header";
import Answer from "@/components/Answer";
import Lesson from "@/components/Lesson";



const Page = () => {

  const dispatch = useAppDispatch();

  useEffect(() => {  
    dispatch({ type: "INITIAL_LOAD", payload: { key: "2024-12-29" } });
  }, []);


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