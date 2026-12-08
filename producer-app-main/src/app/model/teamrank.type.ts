// Entry of the coach / gym rankings (GET /api/score/coaches, /api/score/gyms).
// Team score: coach = points of his athletes, gym = its coaches + gym-only members.
export type teamranktype = {
    rank: number;
    id: string;
    name: string;
    score: number;
    members: number;
    coaches?: number;   // gyms only
}
