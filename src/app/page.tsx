"use client";

import Answer from "@/components/Answer";
import ButtonNext from "@/components/ButtonNext";
import ButtonLast from "@/components/ButtonLast";
import Lesson from "@/components/Lesson";
// import ConferenceTalks from "@/components/ConferenceTalks";
// import NewComponent from "@/components/NewComponent";

export default function Home() {
  function handleLastClick() {
    console.log("Last Button clicked!");
  }

  function handleNextClick() {
    console.log("Next Button clicked!");
  }

  return (
  <div className="page">
    <div className="row justify-center">
      <div className="card text-m">
        <ButtonLast onClick={handleLastClick} />
      </div>
      <div className="card text-l">
        <p>is it Sunday School?</p>
      </div>
      <div className="card text-m">
        <ButtonNext onClick={handleNextClick} />
      </div>
    </div>
    <div className="row justify-center">
      <div className="card">
        <Answer />
      </div>
    </div>
    <div className="row justify-center">
      <div className="card">
        <Lesson />
      </div>
    </div>
    {/* <div className="row justify-center">
      <div className="card">
        <ConferenceTalks />
      </div>
    </div> */}



    {/* <div className="row justify-center">
      <div className="card">
        <div className="component-design">
          <NewComponent />
        </div>
      </div>
    </div> */}


  </div>
  
  );
}
