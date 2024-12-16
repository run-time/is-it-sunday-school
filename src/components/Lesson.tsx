"use client";

import React from "react";
import { data } from "../app/state";

const Lesson = () => {
  function handleClick() {
    var now = new Date().valueOf();
    setTimeout(function () {
        if (new Date().valueOf() - now > 100) return;
        location.assign(data.link);
    }, 25);
    location.assign(data.glink);
  }


  return (
    <div className="row justify-center">
      <div className="card">
        <button onClick={handleClick} className="lesson text-m">
          Come Follow Me Lesson → {data.title}
        </button>
      </div>
    </div>
  );
};

export default Lesson;