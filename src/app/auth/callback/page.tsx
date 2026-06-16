"use client";

import { Suspense } from "react";
import AuthCallbackContent from "./AuthCallbackContent";

export default function AuthCallback() {
  return (
    <Suspense fallback={<div className="container"><div className="card"><p>Loading...</p></div></div>}>
      <AuthCallbackContent />
    </Suspense>
  );
}
