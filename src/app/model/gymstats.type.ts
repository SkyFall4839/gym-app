// Response of GET /api/stats/gymstats.
export type demographics = {
    count: number;
    gender: Record<string, number>;
    discipline: Record<string, number>;
    niveau: Record<string, number>;
    averageAge: number | null;
}

export type rankentry = {
    rank: number;
    id: string;
    name: string;
    score: number;
    members: number;
    coaches?: number;
}

export type gymstatstype = {
    team: {
        score: number;              // team score of this gym
        rank: number | null;        // place among all gyms
        gyms: number;               // number of gyms in the ranking
        topGyms: Array<rankentry>;
        coaches: Array<rankentry>;  // this gym's coaches, best first
    };
    members: demographics & { top: Array<{ name: string; score: number }> };
    all: demographics;
    coaches: number;
    events: {
        total: number;
        upcoming: number;
        attendees: number;
        cancellations: number;
        attendanceRate: number | null;   // percent
    };
    posts: { total: number; likes: number; comments: number };
}
