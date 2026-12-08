// An event created by the logged-in producer (GET /api/event/getOwn).
export type owneventtype = {
    id: string;
    name: string;
    date: string;
    description: string;
    location: string;
    status: boolean;          // true = private, false = public
    attending: Array<{ id: string; name: string }>;
    cancelled: number;        // number of people who cancelled
}
