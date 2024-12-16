"use client";

import React from "react";
import Link from "next/link";
import { data } from "../app/state";

const Lesson = () => {

  return (
    <div className="row justify-center">
      <div className="card">
        <Link href={data.link} className="lesson text-m">
          Come Follow Me Lesson → {data.title}
        </Link>
      </div>
    </div>
  );
};

export default Lesson;