"use client";

import React from "react";
import { AppProvider } from "../state/AppStore";
import Page from "@/components/Page";

export default function Home() {
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  );
}
