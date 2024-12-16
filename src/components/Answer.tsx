"use client";

import React from "react";
import { data } from "../app/state";

const Answer = () => {
  function getMiddleWords(d:Number) {
    let ret = '';
    if (d === 0) {
      ret = 'today';
    } else if (d === 1) {
      ret = 'tomorrow';
    } else {
      ret = `${d} days`;
    }

    return ret;
  }

  const startWords = (data.daysUntilNextSunday === 0) ? '' : 'in';
  const middleWords = getMiddleWords(data.daysUntilNextSunday);
  const endWords = (data.daysUntilNextSunday === 0) ? 'is' : `it will be`;
  
  return (
    <div className="row justify-center">
      <div className="card">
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
        <b>{data.room}</b> is the second hour of church
        </div>
      </div>
    </div>
  );
};

export default Answer;