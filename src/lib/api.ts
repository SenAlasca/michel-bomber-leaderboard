const API_BASE = "https://api.delinda.site/michel_bomber/endpoints";

export interface UserProfile {
  user_id: string;
  username: string;
  score: number;
  rank: number;
  total_players: number;
  last_5_entries: { score: number; created_at: string }[];
}

export interface LeaderboardEntry {
  user_id: string;
  username: string;
  score: number;
  rank: number;
}

export interface RawEntry {
  id: string;
  user_id: string;
  username: string;
  score: number;
  created_at: string;
}

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const json = await res.json();
  if (!json.success) throw new Error(json.error || "API error");
  return json.data as T;
}

export function getUserProfile(userId: string): Promise<UserProfile> {
  return fetchJSON(`${API_BASE}/get_user_profile.php?user_id=${encodeURIComponent(userId)}`);
}

export function getLeaderboard(count: number = 50): Promise<LeaderboardEntry[]> {
  return fetchJSON(`${API_BASE}/get_leaderboard.php?count=${count}`);
}

export function getEntries(count: number = 500): Promise<RawEntry[]> {
  return fetchJSON(`${API_BASE}/get_entries.php?count=${count}`);
}

export function getUser(): { userId: string; username: string } | null {
  if (typeof window === "undefined") return null;
  const userId = localStorage.getItem("user_id");
  const username = localStorage.getItem("username");
  if (userId && username) return { userId, username };
  return null;
}

export function setUser(userId: string, username: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem("user_id", userId);
  localStorage.setItem("username", username);
}

export async function loginWithDeLinda(): Promise<string> {
  const res = await fetch("/api/auth/links", { method: "POST" });
  const data = await res.json();
  if (!data.auth_url) throw new Error(data.error || "Failed to start login");
  return data.auth_url;
}
