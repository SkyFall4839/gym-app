// Response of GET /api/stats/producerstats.
export type demographics = {
    count: number;
    gender: Record<string, number>;
    discipline: Record<string, number>;
    niveau: Record<string, number>;
    averageAge: number | null;
}

export type producerstatstype = {
    followers: number;
    audience: demographics;     // people who signed up for the producer's events
    all: demographics;          // all users, for comparison
    events: {
        total: number;
        upcoming: number;
        attendees: number;
        cancellations: number;
        attendanceRate: number | null;   // percent
    };
    posts: { total: number; likes: number; comments: number };
    topEvents: Array<{ id: string; name: string; date: string; attendees: number }>;
}
