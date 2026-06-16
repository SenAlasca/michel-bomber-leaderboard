"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { setUser } from "@/lib/api";

export default function AuthCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) {
      router.replace("/?error=no_token");
      return;
    }

    fetch("/api/auth/exchange", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user_id && data.username) {
          setUser(data.user_id, data.username);
          router.replace("/");
        } else {
          router.replace("/?error=exchange_failed");
        }
      })
      .catch(() => {
        router.replace("/?error=exchange_failed");
      });
  }, [searchParams, router]);

  return (
    <div className="container">
      <div className="card">
        <p>Logging you in...</p>
      </div>
    </div>
  );
}
