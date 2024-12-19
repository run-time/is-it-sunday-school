"use client";

import React from "react";
import { data, useAppState } from "@/state/AppStore";

const Answer = () => {
  const state = useAppState();
  console.log(state);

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

  function getIsWill(d:Number) {
    const ret = (d === 0) ? 'is' : 'will be';
    return ret;
  }

  const startWords = (data.daysUntilNextSunday === 0) ? '' : 'in';
  const middleWords = getMiddleWords(data.daysUntilNextSunday);
  const endWords = (data.daysUntilNextSunday === 0) ? 'is' : `it will be`;
  const iswill = getIsWill(data.daysUntilNextSunday);
  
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
          {startWords} <b>{middleWords}</b> {endWords} the <b>{data.position} Sunday</b> of the month and the second hour {iswill} <b>{data.room}</b>
        </div>
      </div>
    </div>
  );
};

export default Answer;