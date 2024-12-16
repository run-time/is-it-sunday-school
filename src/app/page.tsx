"use client";

import Header from "@/components/Header";
import Answer from "@/components/Answer";
import Lesson from "@/components/Lesson";
// import ConferenceTalks from "@/components/ConferenceTalks";
// import NewComponent from "@/components/NewComponent";

export default function Home() {
  return (
  <div className="page">
    <Header />
    <Answer />
    <Lesson />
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
