"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const Answer = () => {
  function capFirst(str) {
    const ret = str?.charAt(0).toUpperCase() + str?.slice(1) || '';
    return ret;
  }

  const state = useAppState();
  let position = capFirst(state.sundayWeekCount);
  if (position === 'Gc') {
    position = '';
  }

  const PastAnswer = () => {
    return (
      <div className="text-m">
        <b>{position} Sunday</b> was <b>{state.sundayClassroom}</b>
      </div>
    );
  }

  const FutureAnswer = () => {
    return (
      <div className="text-m">
        <b>{position} Sunday</b> will be <b>{state.sundayClassroom}</b>
      </div>
    );
  }

  const CurrentAnswer = () => {
    function getMiddleWords(d) {
      let ret = '';
      if (d === 0 || d === 7) {
        ret = 'Today';
      } else if (d === 1) {
        ret = 'Tomorrow';
      } else {
        ret = `${d} days`;
      }
  
      return ret;
    }
  
    function getIsWill(d) {
      const ret = (d === 0 || d === 7) ? 'is' : 'will be';
      return ret;
    }
  
    const startWords = (state.sundayOffset === 7 || state.sundayOffset <= 1) ? '' : 'in';
    const middleWords = getMiddleWords(state.sundayOffset);
    const endWords = (state.sundayOffset === 0 || state.sundayOffset === 7) ? 'is' : `it will be`;
    const iswill = getIsWill(state.sundayOffset);

    return (
      <div className="text-m">
        {startWords} <b>{middleWords}</b> {endWords} the <b>{position} Sunday</b> of the month and the second hour {iswill} <b>{state.sundayClassroom}</b>
      </div>
    );
  }
  
  return (
    <div className="row justify-center">
      <div className="card">
        <h1 className="text-xxxl">{(state.isSundaySchool) ? 'YES' : 'NO'}</h1>
        <div>
          <br></br>
          <br></br>
        </div>
        { state.isCurrentWeek === 'current' && <CurrentAnswer /> }
        { state.isCurrentWeek === 'future' && <FutureAnswer /> }
        { state.isCurrentWeek === 'past' && <PastAnswer /> }
      </div>
    </div>
  );
};

export default Answer;