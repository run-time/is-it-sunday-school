"use client";

import React from "react";
import Lesson from "@/components/Lesson";
import RecentGeneralConferenceTalks from "@/components/RecentGeneralConferenceTalks";

const NewMode = () => (
  <>
    <div className="row justify-center">
      <div className="card">
        <h1 className="text-answer">YES</h1>
      </div>
    </div>
    <div className="new-mode-section-title">Sunday School</div>
    <Lesson />
    <div className="row justify-center">
      <div className="card">
        <div className="new-mode-section-title">Priesthood &amp; Relief Society</div>
        <div className="container">
          <RecentGeneralConferenceTalks />
        </div>
      </div>
    </div>
  </>
);

export default NewMode;