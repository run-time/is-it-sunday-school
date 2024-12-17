"use client";

import React from "react";
import { data } from "../app/state";

const Lesson = () => {
  function handleClick() {
    console.log('click');
    try {
      console.log('try');
      location.assign(data.link);
    }
    catch (error) {
      console.log('catch');
      if (error instanceof Error) {
        console.log(error.message);
      }
    }
    finally {
      console.log('finally');
    }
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
    </>
  );
};

export default Lesson;