"use client";

import React from "react";
import Link from "next/link";
import { data } from "../app/state";

const ConferenceTalks = () => {
  return (
    <div className="text-m">
      <Link href={data.talks[0]} className="lesson">
        Conference Talk of the Day
      </Link>
    </div>
  );
};

export default ConferenceTalks;