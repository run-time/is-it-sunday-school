"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const Podcast = () => {
  const state = useAppState();
  console.log('Podcast', state);

  if (!state?.data) return null;

  const links = state?.podcast[state?.view?.dateKey] || [];
  console.log('Links', links);

  const hidePodcast = !links || links.length === 0;

  return (hidePodcast) ? null : (
    <div className="row justify-center">
      <div className="card">
        <div className="container">
          <div className="container-title">followHIM Podcast</div>
          <div className="container-body">
            <ul className="container-list">
              {links.map((link, i) => (
                <li key={i}>
                  <span className="container-value">
                    <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" >
                      {link.title}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Podcast;