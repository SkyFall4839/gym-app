export type profiletype = {
    type: number;
    role?: number;   // 1 = user, 2 = coach, 3 = gym, 4 = producer
    userid: string;
    username: string;
    image: File;
    birthday: string;
    niveau: string;
    discipline: string;
    gender: string; 
    description: string;
    location: string;
    groups: Array<string>,
    score: number,
    status: string
}