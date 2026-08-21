"use client";

import React from "react";
import { useAppState } from "@/state/AppStore";

const getLatestConference = (conferences) => {
  const entries = Object.entries(conferences || {}).filter(([key]) =>
    /^\d{4}-(04|10)$/.test(key),
  );
  entries.sort(([firstKey], [secondKey]) => secondKey.localeCompare(firstKey));
  return entries[0]?.[1];
};

const RecentGeneralConferenceTalks = () => {
  const state = useAppState();
  const latestConference = getLatestConference(state?.conferences);
  const sessions = latestConference?.sessions || [];

  if (!sessions.length) {
    return null;
  }

  return (
    <div className="row justify-center">
      <div className="card">
        <div className="container">
          <div className="conference-talks">
            {sessions.map((session, sessionIndex) => (
              <details
                className="conference-session"
                open
                key={session.link || session.title || sessionIndex}
              >
                <summary className="conference-session-summary">
                  <span
                    className="conference-session-chevron"
                    aria-hidden="true"
                  >
                    <svg
                      width="66px"
                      height="43px"
                      viewBox="0 0 66 43"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M40.1543933,3.89485454 L43.9763149,0.139296592 C44.1708311,-0.0518420739 44.4826329,-0.0518571125 44.6771675,0.139262789 L65.6916134,20.7848311 C66.0855801,21.1718824 66.0911863,21.8050225 65.704135,22.1989893 C65.7000188,22.2031793 65.6958657,22.2073326 65.6916762,22.2114492 L44.677098,42.8607841 C44.4825957,43.0519059 44.170824,43.0519358 43.9762853,42.8608513 L40.1545186,39.1069479 C39.9575152,38.9134427 39.9546793,38.5968729 40.1481845,38.3998695 C40.1502893,38.3977268 40.1524132,38.395603 40.1545562,38.3934985 L56.9937789,21.8567812 C57.1908028,21.6632968 57.193672,21.3467273 57.0001876,21.1497035 C56.9980647,21.1475418 56.9959223,21.1432767 56.9937605,21.1432767 L40.1545208,4.60825197 C39.9574869,4.41477773 39.9546013,4.09820839 40.1480756,3.90117456 C40.1501627,3.89904911 40.1522682,3.89694254 40.1543933,3.89485454 Z" />
                    </svg>
                  </span>
                  <span>{session.title}</span>
                </summary>
                <div className="conference-session-talks">
                  {(session.talks || []).map((talk) => (
                    <div
                      className="conference-talk"
                      key={talk.link || `${talk.title}-${talk.author}`}
                    >
                      <a
                        href={talk.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {talk.title}
                      </a>
                      <div>{talk.author}</div>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentGeneralConferenceTalks;
