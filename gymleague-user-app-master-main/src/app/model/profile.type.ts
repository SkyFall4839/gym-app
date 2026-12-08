export type profiletype = {
    type: number;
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