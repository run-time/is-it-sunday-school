"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";
import Line from "@/components/Line";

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
            <div className="container-title">followHIM Podcasts</div>
            <Line />
            <div className="container-body">
              <div className="podcast-links-container">
                {links.map((link, i) => (
                  link.url !== "" && (
                    <a 
                      key={i} 
                      href={`https://youtu.be/${link.url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="podcast-link"
                    >
                      <div>{link.title}</div>
                      <div className="podcast-link-guest">
                        {link.guest}
                      </div>
                    </a>
                  )
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default Podcast;
