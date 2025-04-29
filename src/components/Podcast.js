"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const Podcast = () => {
  const state = useAppState();

  if (!state?.data) {
    return null;
  }

  const links = state?.podcast[state?.view?.dateKey] || [];
  const firstLinkEmpty = links[0]?.url === "";

  if (!links || links?.length < 1 || firstLinkEmpty) {
    return null;
  } else {
    return (
      <div className="row justify-center">
        <div className="card">
          <div className="container">
            <div className="container-title">followHIM Podcast</div>
            <div className="container-body">
              <ul className="container-list">
                {links.map((link, i) => (
                  link.url !== "" && <li key={i}>
                    <span className="container-value">
                      <a key={i} href={`https://youtu.be/${link.url}`} target="_blank" rel="noopener noreferrer" >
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
  }
};

export default Podcast;
