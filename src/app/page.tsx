"use client";

import { Suspense } from "react";
import HomeContent from "./HomeContent";

export default function Home() {
  return (
    <Suspense fallback={<div className="container"><p>Loading...</p></div>}>
      <HomeContent />
    </Suspense>
  );
}
