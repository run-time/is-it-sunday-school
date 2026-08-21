"use client";

import React from "react";
import Lesson from "@/components/Lesson";
import RecentGeneralConferenceTalks from "@/components/RecentGeneralConferenceTalks";

const NewMode = () => (
  <>
    <div className="row justify-center">
      <div className="card">
        <div className="new-mode-section-title">Sunday School</div>
        <h2>Come Follow Me Lesson</h2>
      </div>
    </div>

    <Lesson showHeading={false} />

    <div className="row justify-center">
      <div className="card">
        <div className="new-mode-section-title">Priesthood &amp; Relief Society</div>
        <h2>Recent General Conference Talk</h2>
      </div>
    </div>

    <RecentGeneralConferenceTalks />
  </>
);

export default NewMode;