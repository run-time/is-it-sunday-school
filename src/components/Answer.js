"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";
import Spacer from "@/components/Spacer";

const Answer = ({ hideAnswer = false, trimDescription = false }) => {
  function capFirst(str) {
    const ret = str?.charAt(0).toUpperCase() + str?.slice(1) || '';
    return ret;
  }

  const state = useAppState();
  
  const isGeneralConference = state?.view?.sundayWeekCount === 'gc';
  const position = (isGeneralConference) ? 'First' : capFirst(state?.view?.sundayWeekCount);

  const PastAnswer = () => {
    return (
      <div className="text-l">
        <b>{position} Sunday</b> was <b>{state?.view?.sundayClassroom}</b>
      </div>
    );
  }

  const FutureAnswer = () => {
    return (
      <div className="text-l">
        <b>{position} Sunday</b> will be <b>{state?.view?.sundayClassroom}</b>
      </div>
    );
  }

  const CurrentAnswer = () => {
    let retAnswer = '';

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
  
    const startWords = (state?.view?.sundayOffset === 7 || state?.view?.sundayOffset <= 1) ? '' : 'in';
    const middleWords = getMiddleWords(state?.view?.sundayOffset);
    const endWords = (state?.view?.sundayOffset === 0 || state?.view?.sundayOffset === 7) ? 'is' : `it will be`;
    const iswill = getIsWill(state?.view?.sundayOffset);

    return (isGeneralConference || trimDescription) ? (
      <div className="text-l">
        {startWords} <b>{middleWords}</b> {endWords} the <b>{position} Sunday</b> of the month and {iswill} <b>{state?.view?.sundayClassroom}</b>
      </div>
    ) : (
      <div className="text-l">
        {startWords} <b>{middleWords}</b> {endWords} the <b>{position} Sunday</b> of the month and the second hour {iswill} <b>{state?.view?.sundayClassroom}</b>
      </div>
    );
  }

  const shouldHideAnswer = !state?.view?.dateKey;
  
  return (shouldHideAnswer) ? null : (
    <div className="row justify-center">
      <div className="card">
        {!hideAnswer && <h1 className="text-answer">{(state?.view?.isSundaySchool) ? 'YES' : 'NO'}</h1>}
        <Spacer />
        { state?.view?.isCurrentWeek === 'current' && <CurrentAnswer /> }
        { state?.view?.isCurrentWeek === 'future' && <FutureAnswer /> }
        { state?.view?.isCurrentWeek === 'past' && <PastAnswer /> }
      </div>
    </div>
  );
};

export default Answer;