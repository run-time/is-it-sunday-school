"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const Lesson = () => {
  const state = useAppState();
  const data = {...state.data};
  
  return (
    <div className="row justify-center">
      <div className="card">
        <div className="container">
          <div className="container-title">Come Follow Me</div>
          <div className="container-body">
            <span className="container-label">
              Lesson:
            </span>
            <span className="container-value">
              <a href={data.link} target="_blank" rel="noopener noreferrer" >
                {data.title} - <i>{data.desc}</i>
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;