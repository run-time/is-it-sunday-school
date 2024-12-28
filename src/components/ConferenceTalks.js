"use client";

import React from "react";
// import { useAppState } from "@/state/AppStore";

const ConferenceTalks = () => {
  // const state = useAppState();
  // console.log(state);

  const talks = [
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    },
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    },
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    },
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    },
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    },
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    },
    {
      "title": "Beware of Pride",
      "description": "April 1989",
      "speaker": "President Ezra Taft Benson",
      "link": "https://youtu.be/Bm7DMB4ZbGg"
    }
  ];

  const TalkRow = (talk) => {
    const {link, title, description, speaker} = talk;

    return (
      <div>
        <a href={link} target="_blank">{title} {description} {speaker}</a>
      </div>
    )
  };

  const list = [];

  talks.forEach((talk,index)=>{
    list.push(TalkRow(talk));
  });

  return (
    <div className="text-m">
      {...list}
    </div>
  );
};

export default ConferenceTalks;