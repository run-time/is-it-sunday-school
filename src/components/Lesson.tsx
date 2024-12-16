"use client";

import React from "react";
import { data } from "../app/state";

const Lesson = () => {
  function handleClick() {

    console.log('click');
    var now = new Date().valueOf();
    setTimeout(function () {
      if (new Date().valueOf() - now > 400) {
        return;
      } else {
        location.assign(data.link);
      }
    }, 200);
    location.assign(data.glink);

    // try {
    //   console.log('try');
    //   location.assign(data.glink);
    // } catch (error) {
    //   console.log('catch');
    //   if (error instanceof Error) {
    //     console.error(error.message); // Safe to access properties of Error
    //   } else {
    //     console.error("An unknown error occurred.");
    //   }
    // } finally {
    //   console.log('finally');
    // }
  }


  return (
    <>
    <div className="row justify-center">
      <div className="card">
        <button onClick={handleClick} className="lesson text-m">
          Come Follow Me Lesson → {data.title}
        </button>
      </div>
    </div>
    <div className="row justify-center">
    <div className="card">
        <a href={data.link}>link</a>
      </div>
      <div className="card">
        <a href={data.glink}>glink</a>
      </div>
    </div>
    </>
  );
};

export default Lesson;