"use client";

import React from "react";
import { data } from "../app/state";

const Answer = () => {
  const startWords = (data.daysUntilNextSunday === 0) ? '' : 'in';
  const middleWords = (data.daysUntilNextSunday === 0) ? 'today' : `${data.daysUntilNextSunday} days`;
  const endWords = (data.daysUntilNextSunday === 0) ? 'is' : `it will be`;
  
  return (
    <div>
      <h1 className="text-xxxl">{(data.answer) ? 'YES' : 'NO'}</h1>
      <div>
        <br></br>
        <br></br>
      </div>
      <div className="text-l">
        <b>{data.nextSunday}</b>
      </div>
      <div>
        <br></br>
      </div>
      <div className="text-m">
        {startWords} <b>{middleWords}</b> {endWords} the <b>{data.position} Sunday</b> of the month
      </div>
      <div className="text-m">
        the second hour of church will be <b>{data.room}</b>
      </div>
    </div>
  );
};

export default Answer;