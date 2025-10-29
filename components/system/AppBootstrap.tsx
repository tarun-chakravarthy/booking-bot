"use client";

import { useEffect } from "react";

import { configureAmplify } from "@/lib/amplifyClient";

export function AppBootstrap() {
  useEffect(() => {
    configureAmplify();
  }, []);

  return null;
}
