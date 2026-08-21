"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";
import Line from "@/components/Line";

const Lesson = ({ showHeading = false }) => {
  const state = useAppState();
  const {title, description, link} = state?.view?.lesson || { title: '', description: '', link: '' };
  
  const hideLesson = !title || !link;

  return (hideLesson) ? null : (
    <div className="row justify-center">
      <div className="card">
        <div className="container">
          {showHeading && <div className="container-title">Come Follow Me Lesson</div>}
          {showHeading && <Line />}
          <div className="container-body">
            <span className="container-value">
              <a className="come-follow-me-link" href={link} target="_blank" rel="noopener noreferrer" >
                <div className="cfm-title">{title}</div>
                <div className="cfm-description">
                  {description}
                </div>
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;