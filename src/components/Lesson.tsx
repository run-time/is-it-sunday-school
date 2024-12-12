"use client";

import React from "react";
import Link from "next/link";
import { data } from "../app/state";

const Lesson = () => {

  return (
    <div className="text-m">
      <Link href={data.link} className="lesson">
        Study the Lesson: {data.title}
      </Link>
    </div>
  );
};

export default Lesson;