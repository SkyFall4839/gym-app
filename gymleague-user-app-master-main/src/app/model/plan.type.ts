import { WritableSignal } from "@angular/core";

export type plantype = {
    id: string;
    name: string;
    user: number;
    coach: number;
    exercises: WritableSignal<Array<String>>;
}