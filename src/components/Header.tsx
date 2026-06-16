"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getUser } from "@/lib/api";

const links = [
  { href: "/", label: "Home" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/entries", label: "Entries" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const user = getUser();
    if (user) setUsername(user.username);
  }, []);

  function handleLogout() {
    localStorage.removeItem("user_id");
    localStorage.removeItem("username");
    setUsername(null);
    router.push("/");
  }

  return (
    <div className="container">
      <nav className="nav">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={pathname === l.href ? "active" : ""}
          >
            {l.label}
          </Link>
        ))}
        {username && (
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 14, color: "#666" }}>{username}</span>
            <button
              onClick={handleLogout}
              style={{
                padding: "4px 10px",
                borderRadius: 6,
                border: "1px solid #ddd",
                background: "#fff",
                fontSize: 13,
                cursor: "pointer",
                color: "#666",
              }}
            >
              Logout
            </button>
          </span>
        )}
      </nav>
    </div>
  );
}
