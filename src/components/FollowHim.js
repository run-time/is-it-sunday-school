"use client";

import React, { useEffect } from "react";
import { useAppState } from "@/state/AppStore";

const FollowHim = () => {
  async function fetchData() {
    const res = await fetch('/api/checkFollowHim');
    const data = await res.json();
    console.log(data);
  }

  useEffect(() => {
    fetchData();
  } , []);

  const state = useAppState();
  const {title, description, link} = state?.podcast || { title: '', description: '', link: '' };
  const finalLink = link ? `https://youtu.be/${link}` : '';
  
  return (
    <div className="row justify-center">
      <div className="card">
        <div className="container">
          <div className="container-title">followHIM Podcast</div>
          <div className="container-body">
            <span className="container-value">
              <a href={finalLink} target="_blank" rel="noopener noreferrer" >
                {title} - <i>{description}</i>
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowHim;