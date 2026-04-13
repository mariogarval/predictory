const BASE_URL = process.env.ESPN_SITE_API_BASE_URL ?? "https://site.api.espn.com/apis/site/v2/sports";
const LEAGUE = process.env.ESPN_SOCCER_LEAGUE ?? "uefa.champions";
const HOME_TEAM = (process.env.TARGET_HOME_TEAM ?? "Atletico Madrid").toLowerCase();
const AWAY_TEAM = (process.env.TARGET_AWAY_TEAM ?? "Barcelona").toLowerCase();

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 0 } });
  if (!res.ok) throw new Error(`ESPN error ${res.status}`);
  return res.json() as Promise<T>;
}

export async function fetchScoreboard(date?: string) {
  const qp = date ? `?dates=${date}` : "";
  return fetchJson<any>(`${BASE_URL}/soccer/${LEAGUE}/scoreboard${qp}`);
}

export async function discoverTargetMatch(date?: string) {
  const sb = await fetchScoreboard(date);
  const ev = sb?.events?.find((e: any) => {
    const c = e?.competitions?.[0]?.competitors ?? [];
    const names = c.map((x: any) => (x.team?.displayName ?? "").toLowerCase());
    return names.some((n: string) => n.includes(HOME_TEAM)) && names.some((n: string) => n.includes(AWAY_TEAM));
  });
  return ev ?? null;
}

export async function fetchSummary(eventId: string) {
  return fetchJson<any>(`${BASE_URL}/soccer/${LEAGUE}/summary?event=${eventId}`);
}
