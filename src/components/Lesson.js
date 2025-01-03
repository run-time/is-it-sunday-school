"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const Lesson = () => {
  const state = useAppState();
  const {title, description, link} = state?.view?.lesson || { title: '', description: '', link: '' };
  
  const hideLesson = !title || !link;

  return (hideLesson) ? null : (
    <div className="row justify-center">
      <div className="card">
        <div className="container">
          <div className="container-title">Come Follow Me Lesson</div>
          <div className="container-body">
            <span className="container-value">
              <a href={link} target="_blank" rel="noopener noreferrer" >
                {title} - <i>{description}</i>
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;